var car_num = 0;

function changePicture(number) {
  car_num = number;

  if (car_num == 0) {
    document.getElementById("content-container-img").src =
      "https://file.kelleybluebookimages.com/kbb/base/evox/CP/52931/2024-Chevrolet-Camaro-front_52931_032_1809x693_GCF_cropped.png";
    document.getElementById("content-container-img").alt = "Chevrolet Camaro";
  } else if (car_num == 1) {
    document.getElementById("content-container-img").src =
      "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/vdc-collections/2027/suvs/bolt-ev/trims/2027-c121-bolt-1ff48-2lt-gbj-trimselector.png?imwidth=1920";
    document.getElementById("content-container-img").alt = "Chevrolet Bolt";
  } else if (car_num == 2) {
    document.getElementById("content-container-img").src =
      "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/vdc-collections/2025/suvs/equinox-ev/trim/lt-2/2025-equinox-ev-1mb48-pde-gjv-trimselector.png?imwidth=1920";
    document.getElementById("content-container-img").alt =
      "Chevrolet Equinox EV";
  } else if (car_num == 3) {
    document.getElementById("content-container-img").src =
      "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/vdc-collections/2025/suvs/blazer-ev/trim-walk/03-images/2025-blazer-ev-1mg26-2ss-gnt-trimselector.png?imwidth=1920";
    document.getElementById("content-container-img").alt =
      "Chevrolet Blazer EV";
  } else if (car_num == 4) {
    document.getElementById("content-container-img").src =
      "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/vdc-collections/2026/trucks/sev/trims/01-images/2026-silveradoev-ct35843-3lt-gno-trimselector.png?imwidth=1920";
    document.getElementById("content-container-img").alt =
      "Chevrolet Silverado EV";
  }
}

function nextPicture() {
  car_num += 1;
  if (car_num > 4) {
    changePicture(0);
  } else {
    changePicture(car_num);
  }
}

function prevPicture() {
  car_num -= 1;
  if (car_num < 0) {
    changePicture(4);
  } else {
    changePicture(car_num);
  }
}
