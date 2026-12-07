package com.example;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;

public class User {
    private String login;
    private String passwordHash;

   public User() {}

    public User(String login, String rawPassword) {
        this.login = login;
        this.passwordHash = hashPassword(rawPassword);
    }
    public boolean checkPassword(String rawPassword) {
        if (rawPassword == null) return false;
        return hashPassword(rawPassword).equals(this.passwordHash);
    }

    private static String hashPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encodedHash = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(encodedHash); // Для Java 17+
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Ошибка хеширования пароля", e);
        }
    }

    public String getLogin() { return login; }
    public String getPasswordHash() { return passwordHash; }
}
