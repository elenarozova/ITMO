package com.example;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@WebServlet("/check")
public class AreaCheckServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        long startTime = System.nanoTime();
        String xStr = request.getParameter("x");
        String yStr = request.getParameter("y");
        String rStr = request.getParameter("r");
        try {
            double x = Double.parseDouble(xStr);
            double y = Double.parseDouble(yStr);
            double r = Double.parseDouble(rStr);

            if (!validate(x, y, r)) {
                response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Параметры не прошли валидацию.....");
                return;
            }

            boolean isHit = calculate(x, y, r);
            ResultBean result = new ResultBean();
            result.setX(x);
            result.setY(y);
            result.setR(r);
            result.setHit(isHit);

            java.time.format.DateTimeFormatter formatter = java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
            result.setCurrentTime(java.time.LocalDateTime.now().format(formatter));

            double executionTime = (System.nanoTime() - startTime) / 1_000_000.0;
            result.setExecutionTime(String.format(java.util.Locale.US, "%.3f ms", executionTime));

            List<ResultBean> history = (List<ResultBean>) getServletContext().getAttribute("resultsList");
            if (history == null) {
                history = new ArrayList<>();
            }
            history.add(0, result); // Добавляем новый результат в самое начало списка
            getServletContext().setAttribute("resultsList", history);

            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            response.getWriter().write(GetterHistory.getHistory(getServletContext()));

        } catch (NumberFormatException e) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST,"Некорректные параметры :(");
        }
    }

    private boolean calculate(double x, double y, double r) {
        double rHalf = r / 2.0;
        if (x >= 0 && x <= rHalf && y <= 0 && y >= -r) {
            return true;
        }
        if (x <= 0 && y <= 0 && (y >= -2*x - r)) {
            return true;
        }
        if (x >= 0 && y >= 0 && ((Math.pow(x, 2) + Math.pow(y, 2)) <= Math.pow(rHalf, 2))) {
            return true;
        }
        return false;
    }

    private static boolean validate(double x, double y, double r) {
        //if (Arrays.asList(new Double[]{-2.0,-1.5,-1.0,-0.5,0.0,0.5,1.0,1.5,2.0} ).contains(x)) {
        if (x>=-2 && x<=2){
            if (y >= -3 && y <= 3) {
                //return Arrays.asList(new Double[]{1.0,1.5,2.0,2.5,3.0} ).contains(r);
                return (r>=1 && r<=3);
            }
        }
        return false;
    }
}
