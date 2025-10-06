package com.fitness.aiservice.service;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
public class GeminiService {
    private final WebClient webClient;

    @Value("${gemini.api.url:}")
    private String apiUrl;

    @Value("${gemini.api.key:}")
    private String apiKey;

    public GeminiService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.build();
    }

    public String getAnswer(String question) {
        // Build JSON body using Map
        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", question)))
                )
        );

        try {
            // Make the POST call
            String response = webClient.post()
                    .uri(apiUrl + "?key=" + apiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
    return response;
//            // Parse nested response
//            List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
//            if (candidates != null && !candidates.isEmpty()) {
//                Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
//                List<Map<String, String>> parts = (List<Map<String, String>>) content.get("parts");
//                return parts.get(0).get("text");
//            } else {
//                return "No response from Gemini.";
//            }
//
        } catch (Exception e) {
            e.printStackTrace();
            return "Error calling Gemini API: " + e.getMessage();
        }
    }
}
