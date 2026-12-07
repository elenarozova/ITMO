<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Вход и Регистрация</title>
    <link rel="stylesheet" href="css/style1.css">
</head>
<body>

    <% if (request.getAttribute("error") != null) { %>
        <p><%= request.getAttribute("error") %></p>
    <% } %>

    <h2>Вход</h2>
    <form action="${pageContext.request.contextPath}/controller" method="post">
        <input type="hidden" name="action" value="login">
        <label>Логин: <input type="text" name="login" required></label><br>
        <label>Пароль: <input type="password" name="password" required></label><br>
        <button type="submit">Войти</button>
    </form>

    <hr>

    <h2>Регистрация</h2>
    <form action="${pageContext.request.contextPath}/controller" method="post">
        <input type="hidden" name="action" value="register">
        <label>Логин: <input type="text" name="login" required></label><br>
        <label>Пароль: <input type="password" name="password" required></label><br>
        <button type="submit">Зарегистрироваться</button>
    </form>

</body>
</html>
