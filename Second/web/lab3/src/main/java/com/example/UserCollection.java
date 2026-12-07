package com.example;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class UserCollection {
    private static final Map<String, User> USERS = new ConcurrentHashMap<>();
    public static boolean register(String loginIn, String password) {
        if (loginIn == null || loginIn.isBlank() || password == null || password.isBlank()) {
            return false;
        }
        String login = loginIn.trim();
        return USERS.putIfAbsent(login, new User(login, password)) == null;
    }
    public static User authenticate(String login, String rawPassword) {
        if (login == null || rawPassword == null) return null;
        User user = USERS.get(login.trim());
        if (user != null && user.checkPassword(rawPassword)) {
            return user;
        }
        return null;
    }
    public static Map<String, User> getAll() { return USERS; }
    public static void putAll(Map<String, User> loaded) {
        if (loaded != null) USERS.putAll(loaded);
    }
}
