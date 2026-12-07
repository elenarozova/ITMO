package com.example;

import jakarta.servlet.ServletContext;

import java.util.ArrayList;
import java.util.List;

public class GetterHistory {
    public static String getHistory(ServletContext context){
        List<ResultBean> history = (List<ResultBean>) context.getAttribute("resultsList");
        if (history == null){
            history = new ArrayList<>();
        }
        StringBuilder jsonBuilder = new StringBuilder("[");
        for (int i = 0; i < history.size(); i++) {
            ResultBean bean = history.get(i);
            jsonBuilder.append(String.format(java.util.Locale.US,
                    "{\"x\":%.2f, \"y\":%.2f, \"r\":%.2f, \"result\":%b, \"date\":\"%s\", \"time\":\"%s\"}",
                    bean.getX(), bean.getY(), bean.getR(), bean.isHit(), bean.getCurrentTime(), bean.getExecutionTime()
            ));
            if (i < history.size() - 1) {
                jsonBuilder.append(",");
            }
        }
        jsonBuilder.append("]");
        return jsonBuilder.toString();
    }
}
