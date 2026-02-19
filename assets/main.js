let users = {
  ali: "admin",
  ayse: "user",
  mehmet: "user"
};

let name = prompt("Adınızı yazınız.");
name = name.toLowerCase();
name = name.trim();

let yeniAd;
let yeniYetki;


if (!(name in users)) {
  console.log("Kullanıcı bulunamadı!");

} else if (users[name] === "admin") {
  yeniAd = prompt("Eklenecek yeni ismi girin.");
  yeniYetki = prompt("Yetkisi nedir?");

  users[yeniAd] = yeniYetki;
  console.log(users);

} else if (users[name] === "user") {
  console.log("Ekleme yetkiniz yok.");
}


