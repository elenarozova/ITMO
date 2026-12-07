<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ page import="java.util.List" %>
<!DOCTYPE html>
<html lang="">
  <head>
    <meta charset="utf-8">
    <title>Rozova Elena lab2</title>
    <link rel="stylesheet" href="css/style1.css">
  </head>
  <body>
    <header>
        Розова Елена Алексеевна <br>
        группа: 3210 <br> вариант:790 <br>
        Вы вошли как: <b>${sessionScope.user.login}</b>
    </header>

    <main>
      <div id="canvasform">
        <div id="formDiv">
            <form action="{pageContext.request.contextPath}/controller" method="get" id="forma">
                <label for="x" id="labelX"></label>
                <div id="valueX"></div>
                <input type="hidden" id="inputX" name="x" value="">


                <br>
                <label for="y">Выберите Y (-3;3)</label> <br>
                <input type="text" id="Ytext" name="y" class="text_place" maxlength="17">
                
                <br><br>
                 <label for="r" id="labelR">Выберите R</label>
                <div id="valueR"></div>
                <br><br>
                <button type="submit" id="senderForm">Отправить</button>
                <br><br>
                <div id="error"></div>
            </form>
            <form action="${pageContext.request.contextPath}/controller" method="get" id="forma">
                      <input type="hidden" name="action" value="logout">
                      <button type="submit">Выйти</button>
            </form>

        </div>
        <div id="canvasDiv">
        <canvas id="grafic" width="600" height="600"></canvas>
      </div>
    </div>
    <div id="tableDiv">
      <form action="" id="pagForm" >
          <label for="textPagin" id="labPag">Введите количество строчек на странице таблицы</label>
          <br>
          <input type="text" id="textPagin" name="textPagin">
          <button type="submit" id="buttonPagin">Пагинаци</button>
      </form>

      <button id="last"><</button>
      <button id="clearLocalStorage">Отчистить таблицу</button>
      <button id="next">></button>
      <table class="table_for_reults">
          <thead>
          <tr class="table_for_reults">
              <th>X</th>
              <th>Y</th>
              <th>R</th>
              <th>Результат</th>
              <th>Дата и время</th>
              <th>Время выполнения скрипта</th>
          </tr>
          </thead>
          <tbody class="table_for_reults" id="bodyTable"></tbody>
      </table>
      </div>
    </main>

    <script src="js/script.js"></script>
  </body>
</html>
