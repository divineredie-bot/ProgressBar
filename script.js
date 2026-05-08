const notifications = document.getElementById("notifications");
const progressInfo = document.getElementById("progressInfo");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");

function startUpload(callback) {
  progressInfo.style.display = "block";
  renderNotificationText("Файл загружается");
  progressText.textContent = "Передаем файл на сервер...";

  let progress = 0;

  const intervalId = setInterval(() => {
    const increment = Math.floor(Math.random() * 6) + 5;
    progress = Math.min(progress + increment, 100);

    progressFill.style.width = progress + "%";
    progressPercent.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(intervalId);
      callback();
    }
  }, 1000);
}

function renderNotificationText(text) {
  notifications.textContent = text;
}

function uploadCompleted() {
  progressInfo.style.display = "none";
  renderNotificationText("Загрузка файла успешно завершена");

  setTimeout(() => {
    renderNotificationText("Файл обрабатывается...");

    setTimeout(() => {
      renderNotificationText("Файл обработан");

      setTimeout(() => {
        renderNotificationText("Сохранение файла...");

        setTimeout(() => {
          renderNotificationText(
            "Файл успешно сохранен и готов к использованию"
          );
        }, 2000);
      }, 1000);
    }, 1000);
  }, 1000);
}

startUpload(uploadCompleted);
