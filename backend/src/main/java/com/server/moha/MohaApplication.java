package com.server.moha;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;

@SpringBootApplication(exclude = {SecurityAutoConfiguration.class})
public class MohaApplication {

	public static void main(String[] args) {
		SpringApplication.run(MohaApplication.class, args);
	}

}
