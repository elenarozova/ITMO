package com.example;

import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;

@WebFilter("/*")
public class AutherFIlter implements Filter {

    @Override
    public void doFilter(ServletRequest servletRequest, ServletResponse servletResponse, FilterChain chain) throws IOException, ServletException {
        HttpServletRequest request = (HttpServletRequest) servletRequest;
        HttpServletResponse response = (HttpServletResponse) servletResponse;
        String path = request.getRequestURI();
        String method = request.getMethod();

        boolean isLoginPage = path.endsWith("log.jsp");
        boolean isAuthController = path.endsWith("/controller") && "POST".equalsIgnoreCase(method);
        boolean isStaticResource = path.endsWith(".css") || path.endsWith(".js");
        HttpSession session = request.getSession(false);
        boolean isLoggedIn = (session != null && session.getAttribute("user") != null);
        if (isLoggedIn || isLoginPage || isAuthController || isStaticResource) {
            chain.doFilter(request, response);
        } else {
            request.getRequestDispatcher("/log.jsp").forward(request, response);
        }
    }
}
