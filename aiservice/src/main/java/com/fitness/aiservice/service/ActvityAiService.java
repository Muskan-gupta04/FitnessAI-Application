package com.fitness.aiservice.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fitness.aiservice.model.Activity;
import com.fitness.aiservice.model.Recommendation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class ActvityAiService {

    private final GeminiService geminiService;

    public Recommendation generateRecommendation(Activity activity) {
        String prompt = createPromptForActivity(activity);
        String aiResponse = geminiService.getAnswer(prompt);
        log.info("Response From AI: {}", aiResponse);
        
        return  processAiResponse(activity,aiResponse);
    }

    private Recommendation processAiResponse(Activity activity, String aiResponse) {
        try{
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode root = objectMapper.readTree(aiResponse);
            String rawText = root.get("candidates")
                    .get(0)
                    .get("content")
                    .get("parts")
                    .get(0)
                    .get("text")
                    .asText();

            // Step 3: Clean the markdown formatting ```json\n...\n```
            String jsonContent = rawText
                    .replaceAll("^```json\\s*", "")  // Remove starting ```json\n
                    .replaceAll("\\s*```$", "");     // Remove ending ```
            log.info("Parsed Response From AI: {}", jsonContent);

            JsonNode extractedJson= objectMapper.readTree(jsonContent);
            JsonNode analysisNode=extractedJson.path("analysis");
            StringBuilder fullAnalysis =new StringBuilder();
            addAnalysisSection(fullAnalysis,analysisNode,"overall","OverAll");
            addAnalysisSection(fullAnalysis,analysisNode,"pace","Pace");
            addAnalysisSection(fullAnalysis,analysisNode,"heartRate","HeartRate");
            addAnalysisSection(fullAnalysis,analysisNode,"caloriesBurned","CaloriesBurned");
            List<String> improvements = extractImprovements(extractedJson.path("improvements"));
            List<String> suggestions = extractSuggestions(extractedJson.path("suggestions"));
            List<String> safety = extractSafety(extractedJson.path("safety"));


            return Recommendation.builder()
                    .userId(activity.getUserId())
                    .activityId(activity.getId())
                    .activityType(activity.getType())
                    .recommendation(fullAnalysis.toString().trim())
                    .improvements(improvements)
                    .suggestions(suggestions)
                    .safety(safety)
                    .createdAt(LocalDateTime.now())
                    .build();
        }catch(Exception e){
            e.printStackTrace();
            return createDefaultRecomendation(activity);
        }
    }

    private Recommendation createDefaultRecomendation(Activity activity) {
        return Recommendation.builder()
                .activityId(activity.getId())
                .userId(activity.getUserId())
                .activityType(activity.getType())
                .recommendation("No analysis available. Please try again later.")
                .improvements(Collections.singletonList("General improvement: Stay consistent with your workouts."))
                .suggestions(Collections.singletonList("Suggestion: Maintain a regular workout schedule and track progress weekly."))
                .safety(Arrays.asList(
                        "Always warm up before starting your activity.",
                        "Stay hydrated.",
                        "Wear appropriate gear.",
                        "Follow safety rules related to your activity."
                ))
                .createdAt(LocalDateTime.now())
                .build();
    }

    private List<String> extractSuggestions(JsonNode suggestionsNode) {
        List<String> suggestions=new ArrayList<>();
        if (suggestionsNode != null && suggestionsNode.isArray()) {
            for (JsonNode  node:suggestionsNode) {

                String workout=node.path("workout").asText();
                String description=node.path("description").asText();
                suggestions.add(String.format("%s:%s",workout,description));
            }
        }
        return suggestions.isEmpty()?
                Collections.singletonList("No specific suggestions provided"):
                suggestions;
    }

    private List<String> extractImprovements(JsonNode improvementsNode) {
        List<String> improvements=new ArrayList<>();
        if (improvementsNode != null && improvementsNode.isArray()) {
            for (JsonNode  node:improvementsNode) {

                String area=node.path("area").asText();
                String detail=node.path("recommendation").asText();
                improvements.add(String.format("%s:%s", area,detail));
            }
        }
        return improvements.isEmpty()?
                Collections.singletonList("No specific improvements provided"):
                improvements;

    }
    private List<String> extractSafety(JsonNode safetyNode) {
        List<String> safetyTips = new ArrayList<>();

        if (safetyNode != null && safetyNode.isArray()) {
            for (JsonNode tipNode : safetyNode) {
                safetyTips.add(tipNode.asText());
            }
        }

        return safetyTips.isEmpty()
                ? Collections.singletonList("No safety tips provided")
                : safetyTips;
    }

    private void addAnalysisSection(StringBuilder fullAnalysis, JsonNode analysisNode, String key, String prefix) {
        if(!analysisNode.path(key).isMissingNode()){
            fullAnalysis.append(prefix)
                    .append(": ")
                    .append(analysisNode.path(key).asText())
                    .append("\n\n");

        }
    }

    private String createPromptForActivity(Activity activity) {
        return String.format("""
            Analyze this fitness activity and provide detailed recommendations in the following **exact JSON format**:
            {
              "analysis": {
                "overall": "Overall analysis here",
                "pace": "Pace analysis here",
                "heartRate": "Heart rate analysis here",
                "caloriesBurned": "Calories analysis here"
              },
              "improvements": [
                {
                  "area": "Area name",
                  "recommendation": "Detailed recommendation"
                }
              ],
              "suggestions": [
                {
                  "workout": "Workout name",
                  "description": "Detailed workout description"
                }
              ],
              "safety": [
                "Safety Point 1",
                "Safety Point 2"
              ]
            }

            Analyze this activity:
            - Activity Type: %s
            - Duration: %d minutes
            - Calories Burned: %d
            - Additional Metrics: %s

            Provide a detailed analysis focusing on performance, improvements, next workout suggestions, and safety guidelines.
            Ensure the response follows the **exact JSON format** shown above.
            """,
                activity.getType(),
                activity.getDuration(),
                activity.getCaloriesBurned(),
                activity.getAdditionalMetrics()
        );
    }
}
