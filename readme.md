### Bu örnek, kullanıcının yetkisine bağlı olarak yeni kullanıcı ekleme mantığını gösterir.

#### Kullanıcı Objesi: users içinde isim ve yetki bilgileri bulunur (admin veya user).

#### Kullanıcı Girişi:

#### prompt() ile giriş yapan kişinin adı alınır.

#### toLowerCase() ve trim() ile format standartlaştırılır.

#### Yetki Kontrolü:

#### Eğer kullanıcı admin ise yeni kullanıcı adı ve yetkisi sorulur ve obje güncellenir.

#### Eğer kullanıcı user ise ekleme yetkisi olmadığı mesajı gösterilir.

#### Eğer kullanıcı obje içinde yoksa "Kullanıcı bulunamadı!" mesajı gösterilir.

#### Sonuç Gösterimi: Güncellenmiş users objesi console.log() ile konsola yazdırılır.