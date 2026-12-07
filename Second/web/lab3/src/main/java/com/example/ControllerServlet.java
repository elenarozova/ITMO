package com.example;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;

@WebServlet("/controller")
public class ControllerServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        String action = request.getParameter("action");
        String login = request.getParameter("login");
        String password = request.getParameter("password");

        if ("register".equals(action)) {
            if (UserCollection.register(login, password)) {
                User user = UserCollection.authenticate(login, password);
                request.getSession().setAttribute("user", user);
                request.getRequestDispatcher("/index.jsp").forward(request, response);
            } else {
                request.setAttribute("error", "Логин уже занят или некорректен");
                request.getRequestDispatcher("/log.jsp").forward(request, response);
            }
            return;
        }
        if ("login".equals(action)) {
            User user = UserCollection.authenticate(login, password);
            if (user != null) {
                request.getSession().setAttribute("user", user);
                request.getRequestDispatcher("/index.jsp").forward(request, response);
            } else {
                request.setAttribute("error", "Неверный логин или пароль");
                request.getRequestDispatcher("/log.jsp").forward(request, response);
            }
        }
    }

    @Override
    protected  void  doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException{
        String x = request.getParameter("x");
        String y = request.getParameter("y");
        String r = request.getParameter("r");
        String action = request.getParameter("action");
        if ("logout".equals(action)) {
            HttpSession session = request.getSession(false);
            if (session != null) {
                session.invalidate();
            }
            request.getRequestDispatcher("/log.jsp").forward(request, response);
            return;
        }
        //

        if ("getHistory".equals(action)) {
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            response.getWriter().write(GetterHistory.getHistory(getServletContext()));
            return;
        }

        if (x != null && y != null && r != null) {
            request.getRequestDispatcher("/check").forward(request, response);
        } else {
            request.getRequestDispatcher("/index.jsp").forward(request, response);
        }

    }
}
