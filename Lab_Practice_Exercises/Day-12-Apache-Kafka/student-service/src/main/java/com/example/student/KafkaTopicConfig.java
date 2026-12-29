package com.example.student;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;
import org.springframework.web.client.RestTemplate;

@Configuration
public class KafkaTopicConfig {

    // Exercise 2: Programmatically create the 'student-events' topic when Kafka broker is enabled
    @Bean
    @ConditionalOnProperty(name = "kafka.enabled", havingValue = "true")
    public NewTopic studentEventsTopic(@Value("${kafka.topic:student-events}") String topic) {
        return TopicBuilder.name(topic)
                .partitions(1)
                .replicas(1)
                .build();
    }

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}
