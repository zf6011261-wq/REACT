/**
 * Фотографии с Unsplash (бесплатная лицензия).
 * Чтобы заменить фото, поменяйте идентификатор или впишите путь к файлу
 * из папки public, например '/photos/my-house.jpg'.
 */
export const photos = {
  duskHouse: 'photo-1600585154340-be6161a56a0c',
  oakHouse: 'photo-1600607688969-a5bfcd646154',
  timberHouse: 'photo-1600566753190-17f0baa2a6c3',
  cubeHouse: 'photo-1523217582562-09d0def993a6',
  porchHouse: 'photo-1570129477492-45c003edd2be',
  redRoofHouse: 'photo-1576941089067-2de3c901e126',
  chalet: 'photo-1568605114967-8130f3a36994',
  sunsetLodge: 'photo-1558036117-15d82a90b9b1',
  villaBlue: 'photo-1600596542815-ffad4c1539a9',
  villaPool: 'photo-1512917774080-9991f1c4c750',
  villaWhite: 'photo-1613490493576-7fde63acd811',
  villaTerrace: 'photo-1613977257363-707ba9348227',
  villaBrick: 'photo-1580587771525-78b9dba3b914',
  poolView: 'photo-1600573472550-8090b5e0745e',
  tower: 'photo-1545324418-cc1a3fa10c00',
  glassFlats: 'photo-1515263487990-61b07816b324',
  balconies: 'photo-1460317442991-0ec209397118',
  brickFlats: 'photo-1574362848149-11496d93a7c7',
  livingBright: 'photo-1600607687939-ce8a6c25118c',
  livingStairs: 'photo-1600566753086-00f18fb6b3ea',
  livingClassic: 'photo-1598928506311-c55ded91a20c',
  livingDesign: 'photo-1618221195710-dd6b41faaea6',
  livingSunny: 'photo-1600210492486-724fe5c67fb0',
  livingArt: 'photo-1567767292278-a4f21aa2d36e',
  livingParquet: 'photo-1493809842364-78817add7ffb',
  livingPlants: 'photo-1502672260266-1c1ef2d93688',
  livingBeige: 'photo-1560185127-6ed189bf02f4',
  livingYellow: 'photo-1586023492125-27b2c045efd7',
  livingScandi: 'photo-1631679706909-1844bbd07221',
  livingFamily: 'photo-1616486338812-3dadae4b4ace',
  studio: 'photo-1522708323590-d24dbb6b0267',
  diningConcrete: 'photo-1600607687920-4e2a09cf159d',
  diningWood: 'photo-1560185007-cde436f6a4d0',
  kitchenOak: 'photo-1600585152220-90363fe7e115',
  kitchenLight: 'photo-1507089947368-19c1da9775ae',
  kitchenBlack: 'photo-1484154218962-a197022b5858',
  kitchenMarble: 'photo-1556911220-bff31c812dba',
  bedroomGrey: 'photo-1600607687644-c7171b42498f',
  bedroomDark: 'photo-1616594039964-ae9021a400a0',
  bedroomArt: 'photo-1540518614846-7eded433c457',
  bedroomLamp: 'photo-1522771739844-6a9f6d5f14af',
  bedroomPlants: 'photo-1615874959474-d609969a20ed',
  bathroomDark: 'photo-1600566752355-35792bedcfea',
  bathroomGlass: 'photo-1584622650111-993a426fbf0a',
  bathroomWhite: 'photo-1552321554-5fefe8c9ef14',
}

const WIDTHS = [480, 800, 1200, 1800]
const isLocal = (id) => id.startsWith('/')

export const photoUrl = (id, width = 1200) =>
  isLocal(id) ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`

export const photoSrcSet = (id) =>
  isLocal(id) ? undefined : WIDTHS.map((w) => `${photoUrl(id, w)} ${w}w`).join(', ')
