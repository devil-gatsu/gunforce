// Authorized Dragonbound-Clone avatar index. Sprite sheets are loaded from jsDelivr CDN.
export interface DragonboundAvatarItem { id:number; asset:number; type:"h"|"b"|"g"|"f"; gender:"m"|"f"|"a"; name:string; shop:boolean; goldPerm:number; cashPerm:number; category:"head"|"body"|"glasses"|"flag"; frame:{x:number;width:number;height:number}; src:string; }
export const DRAGONBOUND_AVATARS: DragonboundAvatarItem[] = [
  {
    "id": 1,
    "asset": 3289,
    "type": "h",
    "gender": "m",
    "name": "Default",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 44,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03289.png"
  },
  {
    "id": 2,
    "asset": 3288,
    "type": "b",
    "gender": "m",
    "name": "Default",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 22,
      "width": 21,
      "height": 16
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03288.png"
  },
  {
    "id": 3,
    "asset": 3312,
    "type": "h",
    "gender": "f",
    "name": "Default",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 44,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03312.png"
  },
  {
    "id": 4,
    "asset": 3313,
    "type": "b",
    "gender": "f",
    "name": "Default",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 22,
      "width": 21,
      "height": 16
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03313.png"
  },
  {
    "id": 5,
    "asset": 1,
    "type": "h",
    "gender": "m",
    "name": "Space Marine",
    "shop": false,
    "goldPerm": 8000,
    "cashPerm": 80,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 27,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00001.png"
  },
  {
    "id": 6,
    "asset": 12,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Soccer Hat",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00012.png"
  },
  {
    "id": 7,
    "asset": 13,
    "type": "h",
    "gender": "m",
    "name": "Cowboy Hat",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 38,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00013.png"
  },
  {
    "id": 8,
    "asset": 16,
    "type": "h",
    "gender": "m",
    "name": "Robin Hood Hat",
    "shop": false,
    "goldPerm": 19000,
    "cashPerm": 190,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 41,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00016.png"
  },
  {
    "id": 9,
    "asset": 25,
    "type": "h",
    "gender": "m",
    "name": "Laurel Crown",
    "shop": false,
    "goldPerm": 60000,
    "cashPerm": 600,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 35,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00025.png"
  },
  {
    "id": 10,
    "asset": 28,
    "type": "h",
    "gender": "m",
    "name": "Magician Hat",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 40,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00028.png"
  },
  {
    "id": 11,
    "asset": 29,
    "type": "h",
    "gender": "m",
    "name": "Chief Hair",
    "shop": false,
    "goldPerm": 900000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 39,
      "height": 54
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00029.png"
  },
  {
    "id": 12,
    "asset": 37,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Birthday Hat",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 24,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00037.png"
  },
  {
    "id": 13,
    "asset": 39,
    "type": "h",
    "gender": "m",
    "name": "Santa",
    "shop": false,
    "goldPerm": 100000,
    "cashPerm": 1000,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 32,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00039.png"
  },
  {
    "id": 14,
    "asset": 41,
    "type": "h",
    "gender": "m",
    "name": "Golden Helmet",
    "shop": false,
    "goldPerm": 1300000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 51,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00041.png"
  },
  {
    "id": 15,
    "asset": 43,
    "type": "h",
    "gender": "m",
    "name": "Indiana Hat",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 36,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00043.png"
  },
  {
    "id": 16,
    "asset": 44,
    "type": "h",
    "gender": "m",
    "name": "Bridegroom Hair",
    "shop": true,
    "goldPerm": 1130000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00044.png"
  },
  {
    "id": 17,
    "asset": 50,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Clown Costume",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 47,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00050.png"
  },
  {
    "id": 18,
    "asset": 51,
    "type": "h",
    "gender": "m",
    "name": "Hip-Hop Hair",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 31,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00051.png"
  },
  {
    "id": 19,
    "asset": 67,
    "type": "h",
    "gender": "m",
    "name": "Rocker Hair",
    "shop": false,
    "goldPerm": 640000,
    "cashPerm": 6400,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 34,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00067.png"
  },
  {
    "id": 20,
    "asset": 70,
    "type": "h",
    "gender": "m",
    "name": "Panda Hat",
    "shop": false,
    "goldPerm": 680000,
    "cashPerm": 6800,
    "category": "head",
    "frame": {
      "x": 33,
      "width": 33,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00070.png"
  },
  {
    "id": 21,
    "asset": 71,
    "type": "h",
    "gender": "m",
    "name": "Great Devil Head",
    "shop": false,
    "goldPerm": 2400000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 42,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00071.png"
  },
  {
    "id": 22,
    "asset": 1,
    "type": "b",
    "gender": "m",
    "name": "Space Marine",
    "shop": false,
    "goldPerm": 15000,
    "cashPerm": 150,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00001.png"
  },
  {
    "id": 23,
    "asset": 12,
    "type": "b",
    "gender": "m",
    "name": "Cowboy",
    "shop": false,
    "goldPerm": 38000,
    "cashPerm": 380,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00012.png"
  },
  {
    "id": 24,
    "asset": 15,
    "type": "b",
    "gender": "m",
    "name": "Robin Hood",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00015.png"
  },
  {
    "id": 25,
    "asset": 18,
    "type": "b",
    "gender": "m",
    "name": "Arch Angel",
    "shop": false,
    "goldPerm": 1500000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 44,
      "width": 43,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00018.png"
  },
  {
    "id": 26,
    "asset": 26,
    "type": "b",
    "gender": "m",
    "name": "Magician A",
    "shop": false,
    "goldPerm": 30000,
    "cashPerm": 300,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00026.png"
  },
  {
    "id": 27,
    "asset": 37,
    "type": "b",
    "gender": "m",
    "name": "Santa",
    "shop": false,
    "goldPerm": 100000,
    "cashPerm": 1000,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00037.png"
  },
  {
    "id": 28,
    "asset": 39,
    "type": "b",
    "gender": "m",
    "name": "Golden Armor",
    "shop": false,
    "goldPerm": 1880000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00039.png"
  },
  {
    "id": 29,
    "asset": 41,
    "type": "b",
    "gender": "m",
    "name": "Indiana Wear",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00041.png"
  },
  {
    "id": 30,
    "asset": 42,
    "type": "b",
    "gender": "m",
    "name": "Tuxedo",
    "shop": true,
    "goldPerm": 1130000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00042.png"
  },
  {
    "id": 31,
    "asset": 48,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Clown Costume",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00048.png"
  },
  {
    "id": 32,
    "asset": 71,
    "type": "b",
    "gender": "m",
    "name": "Panda Clothing",
    "shop": false,
    "goldPerm": 710000,
    "cashPerm": 7100,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00071.png"
  },
  {
    "id": 33,
    "asset": 72,
    "type": "b",
    "gender": "m",
    "name": "Great Devil Clothing",
    "shop": false,
    "goldPerm": 1090000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 48,
      "width": 47,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00072.png"
  },
  {
    "id": 34,
    "asset": 9,
    "type": "h",
    "gender": "f",
    "name": "Rabbit Hair",
    "shop": false,
    "goldPerm": 15000,
    "cashPerm": 150,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 36,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00009.png"
  },
  {
    "id": 35,
    "asset": 11,
    "type": "h",
    "gender": "f",
    "name": "Fruit Angel Hat",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00011.png"
  },
  {
    "id": 36,
    "asset": 14,
    "type": "h",
    "gender": "f",
    "name": "Magician Hat",
    "shop": false,
    "goldPerm": 230000,
    "cashPerm": 2300,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 35,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00014.png"
  },
  {
    "id": 37,
    "asset": 38,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Birthday Hat",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00038.png"
  },
  {
    "id": 38,
    "asset": 42,
    "type": "h",
    "gender": "f",
    "name": "Santa",
    "shop": false,
    "goldPerm": 100000,
    "cashPerm": 1000,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 32,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00042.png"
  },
  {
    "id": 39,
    "asset": 47,
    "type": "h",
    "gender": "f",
    "name": "Bride Hair",
    "shop": true,
    "goldPerm": 1130000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 30,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00047.png"
  },
  {
    "id": 40,
    "asset": 52,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Clown Costume",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 42,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00052.png"
  },
  {
    "id": 41,
    "asset": 55,
    "type": "h",
    "gender": "f",
    "name": "Golden Helmet",
    "shop": false,
    "goldPerm": 1300000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 38,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00055.png"
  },
  {
    "id": 42,
    "asset": 68,
    "type": "h",
    "gender": "f",
    "name": "Elf Hair",
    "shop": false,
    "goldPerm": 690000,
    "cashPerm": 6900,
    "category": "head",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00068.png"
  },
  {
    "id": 43,
    "asset": 75,
    "type": "h",
    "gender": "f",
    "name": "Great Devil Head",
    "shop": false,
    "goldPerm": 2400000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 38,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00075.png"
  },
  {
    "id": 44,
    "asset": 34,
    "type": "b",
    "gender": "f",
    "name": "Devil Clothing",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00034.png"
  },
  {
    "id": 45,
    "asset": 37,
    "type": "b",
    "gender": "f",
    "name": "Red Dress",
    "shop": false,
    "goldPerm": 320000,
    "cashPerm": 3200,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00037.png"
  },
  {
    "id": 46,
    "asset": 40,
    "type": "b",
    "gender": "f",
    "name": "Santa",
    "shop": false,
    "goldPerm": 100000,
    "cashPerm": 1000,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00040.png"
  },
  {
    "id": 47,
    "asset": 45,
    "type": "b",
    "gender": "f",
    "name": "Wedding Dress",
    "shop": true,
    "goldPerm": 1130000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00045.png"
  },
  {
    "id": 48,
    "asset": 50,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Clown Costume",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00050.png"
  },
  {
    "id": 49,
    "asset": 53,
    "type": "b",
    "gender": "f",
    "name": "Golden Armor",
    "shop": false,
    "goldPerm": 1880000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00053.png"
  },
  {
    "id": 50,
    "asset": 71,
    "type": "b",
    "gender": "f",
    "name": "Panda Clothing",
    "shop": false,
    "goldPerm": 710000,
    "cashPerm": 7100,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00071.png"
  },
  {
    "id": 51,
    "asset": 72,
    "type": "b",
    "gender": "f",
    "name": "Great Devil Clothing",
    "shop": false,
    "goldPerm": 1090000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 38,
      "width": 38,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00072.png"
  },
  {
    "id": 52,
    "asset": 11,
    "type": "b",
    "gender": "f",
    "name": "Nymph Clothing",
    "shop": false,
    "goldPerm": 410000,
    "cashPerm": 4100,
    "category": "body",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00011.png"
  },
  {
    "id": 53,
    "asset": 13,
    "type": "b",
    "gender": "f",
    "name": "Magician",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00013.png"
  },
  {
    "id": 54,
    "asset": 21,
    "type": "b",
    "gender": "f",
    "name": "Arch Angel",
    "shop": false,
    "goldPerm": 1500000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00021.png"
  },
  {
    "id": 55,
    "asset": 31,
    "type": "b",
    "gender": "f",
    "name": "Hawaiian Wear",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00031.png"
  },
  {
    "id": 56,
    "asset": 5,
    "type": "g",
    "gender": "m",
    "name": "Heart Painting",
    "shop": true,
    "goldPerm": 15000,
    "cashPerm": 150,
    "category": "glasses",
    "frame": {
      "x": 9,
      "width": 6,
      "height": 7
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00005.png"
  },
  {
    "id": 57,
    "asset": 8,
    "type": "g",
    "gender": "m",
    "name": "Sunglasses",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "glasses",
    "frame": {
      "x": 20,
      "width": 21,
      "height": 8
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00008.png"
  },
  {
    "id": 58,
    "asset": 22,
    "type": "g",
    "gender": "m",
    "name": "Pet-01",
    "shop": false,
    "goldPerm": 900000,
    "cashPerm": 9000,
    "category": "glasses",
    "frame": {
      "x": 18,
      "width": 16,
      "height": 14
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00022.png"
  },
  {
    "id": 59,
    "asset": 23,
    "type": "g",
    "gender": "m",
    "name": "Rudolph Nose",
    "shop": false,
    "goldPerm": 100000,
    "cashPerm": 1000,
    "category": "glasses",
    "frame": {
      "x": 7,
      "width": 7,
      "height": 7
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00023.png"
  },
  {
    "id": 60,
    "asset": 19,
    "type": "g",
    "gender": "m",
    "name": "(RARE) Orbiting Moon",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 14,
      "width": 24,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00019.png"
  },
  {
    "id": 61,
    "asset": 25,
    "type": "g",
    "gender": "m",
    "name": "Love Eye",
    "shop": true,
    "goldPerm": 230000,
    "cashPerm": 2300,
    "category": "glasses",
    "frame": {
      "x": 13,
      "width": 16,
      "height": 8
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00025.png"
  },
  {
    "id": 62,
    "asset": 30,
    "type": "g",
    "gender": "m",
    "name": "M. Sunglasses",
    "shop": false,
    "goldPerm": 420000,
    "cashPerm": 4200,
    "category": "glasses",
    "frame": {
      "x": 17,
      "width": 19,
      "height": 8
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00030.png"
  },
  {
    "id": 63,
    "asset": 31,
    "type": "g",
    "gender": "m",
    "name": "Snorkel",
    "shop": false,
    "goldPerm": 350000,
    "cashPerm": 3500,
    "category": "glasses",
    "frame": {
      "x": 20,
      "width": 22,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00031.png"
  },
  {
    "id": 64,
    "asset": 32,
    "type": "g",
    "gender": "m",
    "name": "Pet-02",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 9400,
    "category": "glasses",
    "frame": {
      "x": 16,
      "width": 14,
      "height": 16
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00032.png"
  },
  {
    "id": 65,
    "asset": 33,
    "type": "g",
    "gender": "m",
    "name": "Pet-03",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 9400,
    "category": "glasses",
    "frame": {
      "x": 15,
      "width": 14,
      "height": 15
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00033.png"
  },
  {
    "id": 66,
    "asset": 34,
    "type": "g",
    "gender": "m",
    "name": "Pet-AD",
    "shop": false,
    "goldPerm": 1800000,
    "cashPerm": 8888,
    "category": "glasses",
    "frame": {
      "x": 16,
      "width": 15,
      "height": 16
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00034.png"
  },
  {
    "id": 67,
    "asset": 37,
    "type": "g",
    "gender": "m",
    "name": "Eagle",
    "shop": false,
    "goldPerm": 710000,
    "cashPerm": 7100,
    "category": "glasses",
    "frame": {
      "x": 33,
      "width": 29,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00037.png"
  },
  {
    "id": 68,
    "asset": 38,
    "type": "g",
    "gender": "m",
    "name": "Parrot",
    "shop": false,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "glasses",
    "frame": {
      "x": 29,
      "width": 25,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00038.png"
  },
  {
    "id": 69,
    "asset": 39,
    "type": "g",
    "gender": "m",
    "name": "Silver Hawk",
    "shop": false,
    "goldPerm": 830000,
    "cashPerm": 8300,
    "category": "glasses",
    "frame": {
      "x": 31,
      "width": 27,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00039.png"
  },
  {
    "id": 70,
    "asset": 41,
    "type": "g",
    "gender": "m",
    "name": "(RARE) Red Parrot",
    "shop": false,
    "goldPerm": 2000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 29,
      "width": 25,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00041.png"
  },
  {
    "id": 71,
    "asset": 43,
    "type": "g",
    "gender": "m",
    "name": "Tears",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "glasses",
    "frame": {
      "x": 8,
      "width": 13,
      "height": 14
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00043.png"
  },
  {
    "id": 72,
    "asset": 46,
    "type": "g",
    "gender": "m",
    "name": "Shocked",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "glasses",
    "frame": {
      "x": 61,
      "width": 67,
      "height": 54
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00046.png"
  },
  {
    "id": 73,
    "asset": 47,
    "type": "g",
    "gender": "m",
    "name": "WorldCup 2006",
    "shop": false,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "glasses",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00047.png"
  },
  {
    "id": 74,
    "asset": 54,
    "type": "g",
    "gender": "m",
    "name": "Legendary Staff",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "glasses",
    "frame": {
      "x": 19,
      "width": 18,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00054.png"
  },
  {
    "id": 75,
    "asset": 59,
    "type": "g",
    "gender": "m",
    "name": "Blue Light Saber",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "glasses",
    "frame": {
      "x": 10,
      "width": 9,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00059.png"
  },
  {
    "id": 76,
    "asset": 60,
    "type": "g",
    "gender": "m",
    "name": "Red Light Saber",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "glasses",
    "frame": {
      "x": 10,
      "width": 9,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00060.png"
  },
  {
    "id": 77,
    "asset": 62,
    "type": "g",
    "gender": "m",
    "name": "(RARE) Inca Bird",
    "shop": false,
    "goldPerm": 5000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 47,
      "width": 45,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00062.png"
  },
  {
    "id": 78,
    "asset": 64,
    "type": "g",
    "gender": "m",
    "name": "(RARE) Candle Stick",
    "shop": false,
    "goldPerm": 3000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 16,
      "width": 15,
      "height": 16
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00064.png"
  },
  {
    "id": 79,
    "asset": 4,
    "type": "g",
    "gender": "f",
    "name": "Heart Painting",
    "shop": true,
    "goldPerm": 15000,
    "cashPerm": 150,
    "category": "glasses",
    "frame": {
      "x": 8,
      "width": 8,
      "height": 7
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00004.png"
  },
  {
    "id": 80,
    "asset": 6,
    "type": "g",
    "gender": "f",
    "name": "Sunglasses",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "glasses",
    "frame": {
      "x": 22,
      "width": 23,
      "height": 9
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00006.png"
  },
  {
    "id": 81,
    "asset": 23,
    "type": "g",
    "gender": "f",
    "name": "Rudolph Nose",
    "shop": false,
    "goldPerm": 4000,
    "cashPerm": 40,
    "category": "glasses",
    "frame": {
      "x": 8,
      "width": 7,
      "height": 6
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00023.png"
  },
  {
    "id": 82,
    "asset": 25,
    "type": "g",
    "gender": "f",
    "name": "Love Eye",
    "shop": false,
    "goldPerm": 230000,
    "cashPerm": 2300,
    "category": "glasses",
    "frame": {
      "x": 7,
      "width": 12,
      "height": 8
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00025.png"
  },
  {
    "id": 83,
    "asset": 30,
    "type": "g",
    "gender": "f",
    "name": "M. Sunglasses",
    "shop": false,
    "goldPerm": 420000,
    "cashPerm": 4200,
    "category": "glasses",
    "frame": {
      "x": 13,
      "width": 17,
      "height": 8
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00030.png"
  },
  {
    "id": 84,
    "asset": 22,
    "type": "g",
    "gender": "f",
    "name": "Pet-01",
    "shop": false,
    "goldPerm": 900000,
    "cashPerm": 9000,
    "category": "glasses",
    "frame": {
      "x": 18,
      "width": 16,
      "height": 14
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00022.png"
  },
  {
    "id": 85,
    "asset": 32,
    "type": "g",
    "gender": "f",
    "name": "Pet-02",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 9400,
    "category": "glasses",
    "frame": {
      "x": 16,
      "width": 14,
      "height": 16
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00032.png"
  },
  {
    "id": 86,
    "asset": 19,
    "type": "g",
    "gender": "f",
    "name": "(RARE) Orbiting Moon",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 14,
      "width": 24,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00019.png"
  },
  {
    "id": 87,
    "asset": 33,
    "type": "g",
    "gender": "f",
    "name": "Pet-03",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 9400,
    "category": "glasses",
    "frame": {
      "x": 15,
      "width": 14,
      "height": 15
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00033.png"
  },
  {
    "id": 88,
    "asset": 34,
    "type": "g",
    "gender": "f",
    "name": "Pet-AD",
    "shop": false,
    "goldPerm": 1800000,
    "cashPerm": 8888,
    "category": "glasses",
    "frame": {
      "x": 16,
      "width": 15,
      "height": 16
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00034.png"
  },
  {
    "id": 89,
    "asset": 37,
    "type": "g",
    "gender": "f",
    "name": "Eagle",
    "shop": false,
    "goldPerm": 710000,
    "cashPerm": 7100,
    "category": "glasses",
    "frame": {
      "x": 33,
      "width": 29,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00037.png"
  },
  {
    "id": 90,
    "asset": 38,
    "type": "g",
    "gender": "f",
    "name": "Parrot",
    "shop": false,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "glasses",
    "frame": {
      "x": 29,
      "width": 25,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00038.png"
  },
  {
    "id": 91,
    "asset": 39,
    "type": "g",
    "gender": "f",
    "name": "Silver Hawk",
    "shop": false,
    "goldPerm": 830000,
    "cashPerm": 8300,
    "category": "glasses",
    "frame": {
      "x": 31,
      "width": 27,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00039.png"
  },
  {
    "id": 92,
    "asset": 43,
    "type": "g",
    "gender": "f",
    "name": "Tears",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "glasses",
    "frame": {
      "x": 6,
      "width": 15,
      "height": 11
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00043.png"
  },
  {
    "id": 93,
    "asset": 41,
    "type": "g",
    "gender": "f",
    "name": "(RARE) Red Parrot",
    "shop": false,
    "goldPerm": 2000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 29,
      "width": 25,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00041.png"
  },
  {
    "id": 94,
    "asset": 46,
    "type": "g",
    "gender": "f",
    "name": "Shocked",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "glasses",
    "frame": {
      "x": 61,
      "width": 67,
      "height": 54
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00046.png"
  },
  {
    "id": 95,
    "asset": 48,
    "type": "g",
    "gender": "f",
    "name": "Napoleon",
    "shop": false,
    "goldPerm": 1130000,
    "cashPerm": 8888,
    "category": "glasses",
    "frame": {
      "x": 15,
      "width": 15,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00048.png"
  },
  {
    "id": 96,
    "asset": 47,
    "type": "g",
    "gender": "f",
    "name": "WorldCup 2006",
    "shop": false,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "glasses",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00047.png"
  },
  {
    "id": 97,
    "asset": 50,
    "type": "g",
    "gender": "f",
    "name": "Nunchakus",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "glasses",
    "frame": {
      "x": 12,
      "width": 11,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00050.png"
  },
  {
    "id": 98,
    "asset": 59,
    "type": "g",
    "gender": "f",
    "name": "Red Light Saber",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "glasses",
    "frame": {
      "x": 10,
      "width": 9,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00059.png"
  },
  {
    "id": 99,
    "asset": 55,
    "type": "g",
    "gender": "f",
    "name": "Legendary Staff",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "glasses",
    "frame": {
      "x": 19,
      "width": 18,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00055.png"
  },
  {
    "id": 100,
    "asset": 60,
    "type": "g",
    "gender": "f",
    "name": "Blue Light Saber",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "glasses",
    "frame": {
      "x": 10,
      "width": 9,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00060.png"
  },
  {
    "id": 101,
    "asset": 64,
    "type": "g",
    "gender": "f",
    "name": "(RARE) Candle Stick",
    "shop": false,
    "goldPerm": 3000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 16,
      "width": 15,
      "height": 17
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00064.png"
  },
  {
    "id": 102,
    "asset": 62,
    "type": "g",
    "gender": "f",
    "name": "(RARE) Inca Bird",
    "shop": false,
    "goldPerm": 5000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 47,
      "width": 45,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00062.png"
  },
  {
    "id": 103,
    "asset": 49,
    "type": "f",
    "gender": "m",
    "name": "Bang Chun",
    "shop": false,
    "goldPerm": 41000,
    "cashPerm": 410,
    "category": "flag",
    "frame": {
      "x": 46,
      "width": 45,
      "height": 53
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00049.png"
  },
  {
    "id": 104,
    "asset": 50,
    "type": "f",
    "gender": "m",
    "name": "Shield Spear",
    "shop": false,
    "goldPerm": 26000,
    "cashPerm": 260,
    "category": "flag",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00050.png"
  },
  {
    "id": 105,
    "asset": 51,
    "type": "f",
    "gender": "m",
    "name": "Golden Hammer",
    "shop": false,
    "goldPerm": 49000,
    "cashPerm": 490,
    "category": "flag",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00051.png"
  },
  {
    "id": 106,
    "asset": 52,
    "type": "f",
    "gender": "m",
    "name": "Japan Umbrella",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "flag",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00052.png"
  },
  {
    "id": 107,
    "asset": 57,
    "type": "f",
    "gender": "m",
    "name": "Radar",
    "shop": false,
    "goldPerm": 34000,
    "cashPerm": 340,
    "category": "flag",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00057.png"
  },
  {
    "id": 108,
    "asset": 58,
    "type": "f",
    "gender": "m",
    "name": "Parasol",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "flag",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00058.png"
  },
  {
    "id": 109,
    "asset": 59,
    "type": "f",
    "gender": "m",
    "name": "GM Hammer",
    "shop": false,
    "goldPerm": 2000000,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00059.png"
  },
  {
    "id": 110,
    "asset": 60,
    "type": "f",
    "gender": "m",
    "name": "Scorpion",
    "shop": false,
    "goldPerm": 26000,
    "cashPerm": 260,
    "category": "flag",
    "frame": {
      "x": 26,
      "width": 28,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00060.png"
  },
  {
    "id": 111,
    "asset": 63,
    "type": "f",
    "gender": "m",
    "name": "Halloween Sword",
    "shop": false,
    "goldPerm": 68000,
    "cashPerm": 680,
    "category": "flag",
    "frame": {
      "x": 65,
      "width": 64,
      "height": 63
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00063.png"
  },
  {
    "id": 112,
    "asset": 65,
    "type": "f",
    "gender": "m",
    "name": "Lion Axe",
    "shop": false,
    "goldPerm": 50000,
    "cashPerm": 500,
    "category": "flag",
    "frame": {
      "x": 44,
      "width": 42,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00065.png"
  },
  {
    "id": 113,
    "asset": 69,
    "type": "f",
    "gender": "m",
    "name": "Fish Spear",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "flag",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 64
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00069.png"
  },
  {
    "id": 114,
    "asset": 68,
    "type": "f",
    "gender": "m",
    "name": "Card Man",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "flag",
    "frame": {
      "x": 57,
      "width": 55,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00068.png"
  },
  {
    "id": 115,
    "asset": 71,
    "type": "f",
    "gender": "m",
    "name": "Bikini Tube 1",
    "shop": false,
    "goldPerm": 530000,
    "cashPerm": 5300,
    "category": "flag",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00071.png"
  },
  {
    "id": 116,
    "asset": 72,
    "type": "f",
    "gender": "m",
    "name": "Bikini Tube 2",
    "shop": false,
    "goldPerm": 530000,
    "cashPerm": 5300,
    "category": "flag",
    "frame": {
      "x": 38,
      "width": 37,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00072.png"
  },
  {
    "id": 117,
    "asset": 73,
    "type": "f",
    "gender": "a",
    "name": "(RARE) Easter Chicken",
    "shop": false,
    "goldPerm": 5000000,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 79
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af00073.png"
  },
  {
    "id": 118,
    "asset": 74,
    "type": "f",
    "gender": "m",
    "name": "(VERY RARE) WOWLG",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 55555,
    "category": "flag",
    "frame": {
      "x": 45,
      "width": 43,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00074.png"
  },
  {
    "id": 119,
    "asset": 76,
    "type": "f",
    "gender": "m",
    "name": "Fortune",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "flag",
    "frame": {
      "x": 54,
      "width": 53,
      "height": 71
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00076.png"
  },
  {
    "id": 120,
    "asset": 78,
    "type": "f",
    "gender": "m",
    "name": "X-mas Tree",
    "shop": false,
    "goldPerm": 100000,
    "cashPerm": 1000,
    "category": "flag",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00078.png"
  },
  {
    "id": 121,
    "asset": 79,
    "type": "f",
    "gender": "m",
    "name": "Halloween",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "flag",
    "frame": {
      "x": 38,
      "width": 37,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00079.png"
  },
  {
    "id": 122,
    "asset": 80,
    "type": "f",
    "gender": "m",
    "name": "Vampire Casket",
    "shop": false,
    "goldPerm": 230000,
    "cashPerm": 2300,
    "category": "flag",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00080.png"
  },
  {
    "id": 123,
    "asset": 81,
    "type": "f",
    "gender": "m",
    "name": "Electric Shock",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "flag",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 42
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00081.png"
  },
  {
    "id": 124,
    "asset": 83,
    "type": "f",
    "gender": "m",
    "name": "Magic Eye",
    "shop": false,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "flag",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00083.png"
  },
  {
    "id": 125,
    "asset": 86,
    "type": "f",
    "gender": "m",
    "name": "Cupid Arrow",
    "shop": true,
    "goldPerm": 380000,
    "cashPerm": 3800,
    "category": "flag",
    "frame": {
      "x": 46,
      "width": 45,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00086.png"
  },
  {
    "id": 126,
    "asset": 95,
    "type": "f",
    "gender": "m",
    "name": "(RARE) Peacock",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 20000,
    "category": "flag",
    "frame": {
      "x": 45,
      "width": 45,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00095.png"
  },
  {
    "id": 127,
    "asset": 118,
    "type": "f",
    "gender": "m",
    "name": "Wedding Flower",
    "shop": true,
    "goldPerm": 1130000,
    "cashPerm": 8888,
    "category": "flag",
    "frame": {
      "x": 41,
      "width": 41,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00118.png"
  },
  {
    "id": 128,
    "asset": 103,
    "type": "f",
    "gender": "m",
    "name": "Lightning Hammer",
    "shop": false,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "flag",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00103.png"
  },
  {
    "id": 129,
    "asset": 124,
    "type": "f",
    "gender": "m",
    "name": "Robot X",
    "shop": false,
    "goldPerm": 1500000,
    "cashPerm": 8888,
    "category": "flag",
    "frame": {
      "x": 48,
      "width": 47,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00124.png"
  },
  {
    "id": 130,
    "asset": 130,
    "type": "f",
    "gender": "m",
    "name": "Happy Stick",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "flag",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 52
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00130.png"
  },
  {
    "id": 131,
    "asset": 96,
    "type": "f",
    "gender": "m",
    "name": "(RARE) Valentine Chocol",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00096.png"
  },
  {
    "id": 132,
    "asset": 119,
    "type": "f",
    "gender": "m",
    "name": "Wedding Balloon",
    "shop": true,
    "goldPerm": 1130000,
    "cashPerm": 8888,
    "category": "flag",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00119.png"
  },
  {
    "id": 133,
    "asset": 132,
    "type": "f",
    "gender": "m",
    "name": "Ghost",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "flag",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00132.png"
  },
  {
    "id": 134,
    "asset": 134,
    "type": "f",
    "gender": "m",
    "name": "Rain Cloud",
    "shop": false,
    "goldPerm": 230000,
    "cashPerm": 2300,
    "category": "flag",
    "frame": {
      "x": 44,
      "width": 43,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00134.png"
  },
  {
    "id": 135,
    "asset": 163,
    "type": "f",
    "gender": "m",
    "name": "(RARE) Lucky",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 38,
      "width": 37,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00163.png"
  },
  {
    "id": 136,
    "asset": 138,
    "type": "f",
    "gender": "m",
    "name": "Black Devil",
    "shop": false,
    "goldPerm": 410000,
    "cashPerm": 4100,
    "category": "flag",
    "frame": {
      "x": 43,
      "width": 40,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00138.png"
  },
  {
    "id": 137,
    "asset": 164,
    "type": "f",
    "gender": "m",
    "name": "Bazooka",
    "shop": false,
    "goldPerm": 1200000,
    "cashPerm": 8888,
    "category": "flag",
    "frame": {
      "x": 56,
      "width": 55,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00164.png"
  },
  {
    "id": 138,
    "asset": 20,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Friendship",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 23,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00020.png"
  },
  {
    "id": 139,
    "asset": 58,
    "type": "h",
    "gender": "m",
    "name": "Riding Hat",
    "shop": false,
    "goldPerm": 150000,
    "cashPerm": 1500,
    "category": "head",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00058.png"
  },
  {
    "id": 140,
    "asset": 69,
    "type": "h",
    "gender": "m",
    "name": "Fireman Helmet",
    "shop": false,
    "goldPerm": 495000,
    "cashPerm": 4950,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 32,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00069.png"
  },
  {
    "id": 141,
    "asset": 72,
    "type": "h",
    "gender": "m",
    "name": "Frankenstein",
    "shop": false,
    "goldPerm": 730000,
    "cashPerm": 7300,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 33,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00072.png"
  },
  {
    "id": 142,
    "asset": 74,
    "type": "h",
    "gender": "m",
    "name": "Angel of Death",
    "shop": false,
    "goldPerm": 415000,
    "cashPerm": 4150,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00074.png"
  },
  {
    "id": 143,
    "asset": 75,
    "type": "h",
    "gender": "m",
    "name": "Metallic Armor",
    "shop": false,
    "goldPerm": 355000,
    "cashPerm": 3550,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 38,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00075.png"
  },
  {
    "id": 144,
    "asset": 76,
    "type": "h",
    "gender": "m",
    "name": "Scarecrow Boy",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 52,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00076.png"
  },
  {
    "id": 145,
    "asset": 77,
    "type": "h",
    "gender": "m",
    "name": "Creature Violet",
    "shop": false,
    "goldPerm": 695000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 40,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00077.png"
  },
  {
    "id": 146,
    "asset": 78,
    "type": "h",
    "gender": "m",
    "name": "Prince Mermaid",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 28,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00078.png"
  },
  {
    "id": 147,
    "asset": 81,
    "type": "h",
    "gender": "m",
    "name": "Viking",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 35,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00081.png"
  },
  {
    "id": 148,
    "asset": 83,
    "type": "h",
    "gender": "m",
    "name": "Elvis Hair",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 28,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00083.png"
  },
  {
    "id": 149,
    "asset": 84,
    "type": "h",
    "gender": "m",
    "name": "Statue of Liberty",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 49,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00084.png"
  },
  {
    "id": 150,
    "asset": 90,
    "type": "h",
    "gender": "m",
    "name": "Indian Chief Hair",
    "shop": false,
    "goldPerm": 1125000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 42,
      "height": 74
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00090.png"
  },
  {
    "id": 151,
    "asset": 91,
    "type": "h",
    "gender": "m",
    "name": "Jr. Wizard",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 57,
      "width": 61,
      "height": 60
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00091.png"
  },
  {
    "id": 152,
    "asset": 92,
    "type": "h",
    "gender": "m",
    "name": "The Great General",
    "shop": false,
    "goldPerm": 825000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 53,
      "width": 35,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00092.png"
  },
  {
    "id": 153,
    "asset": 93,
    "type": "h",
    "gender": "m",
    "name": "General",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 27,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00093.png"
  },
  {
    "id": 154,
    "asset": 94,
    "type": "h",
    "gender": "m",
    "name": "Kangsi",
    "shop": false,
    "goldPerm": 505000,
    "cashPerm": 5050,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 26,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00094.png"
  },
  {
    "id": 155,
    "asset": 95,
    "type": "h",
    "gender": "m",
    "name": "Archangel II",
    "shop": false,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 32,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00095.png"
  },
  {
    "id": 156,
    "asset": 96,
    "type": "h",
    "gender": "m",
    "name": "Insect Warrior",
    "shop": false,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 34,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00096.png"
  },
  {
    "id": 157,
    "asset": 97,
    "type": "h",
    "gender": "m",
    "name": "Black Wizard",
    "shop": false,
    "goldPerm": 355000,
    "cashPerm": 3550,
    "category": "head",
    "frame": {
      "x": 48,
      "width": 38,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00097.png"
  },
  {
    "id": 158,
    "asset": 98,
    "type": "h",
    "gender": "m",
    "name": "Anubis",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 26,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00098.png"
  },
  {
    "id": 159,
    "asset": 99,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Snowman",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00099.png"
  },
  {
    "id": 160,
    "asset": 100,
    "type": "h",
    "gender": "m",
    "name": "Medic",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 29,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00100.png"
  },
  {
    "id": 161,
    "asset": 101,
    "type": "h",
    "gender": "m",
    "name": "Cyber Rabbit",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 37,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00101.png"
  },
  {
    "id": 162,
    "asset": 109,
    "type": "h",
    "gender": "m",
    "name": "Erap Hair",
    "shop": false,
    "goldPerm": 75000,
    "cashPerm": 750,
    "category": "head",
    "frame": {
      "x": 26,
      "width": 24,
      "height": 22
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00109.png"
  },
  {
    "id": 163,
    "asset": 110,
    "type": "h",
    "gender": "m",
    "name": "Katipunero Hat",
    "shop": false,
    "goldPerm": 5000,
    "cashPerm": 50,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00110.png"
  },
  {
    "id": 164,
    "asset": 111,
    "type": "h",
    "gender": "m",
    "name": "Salakot",
    "shop": false,
    "goldPerm": 5000,
    "cashPerm": 50,
    "category": "head",
    "frame": {
      "x": 53,
      "width": 53,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00111.png"
  },
  {
    "id": 165,
    "asset": 112,
    "type": "h",
    "gender": "m",
    "name": "Legendary Helm",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 27,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00112.png"
  },
  {
    "id": 166,
    "asset": 113,
    "type": "h",
    "gender": "m",
    "name": "Dragon Helm",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 33,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00113.png"
  },
  {
    "id": 167,
    "asset": 114,
    "type": "h",
    "gender": "m",
    "name": "Thunderhawk Mask",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 30,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00114.png"
  },
  {
    "id": 168,
    "asset": 119,
    "type": "h",
    "gender": "m",
    "name": "Bat Mask",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 23,
      "width": 21,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00119.png"
  },
  {
    "id": 169,
    "asset": 120,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Invisible",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00120.png"
  },
  {
    "id": 170,
    "asset": 121,
    "type": "h",
    "gender": "m",
    "name": "(RARE) WOWLG",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 31,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00121.png"
  },
  {
    "id": 171,
    "asset": 122,
    "type": "h",
    "gender": "m",
    "name": "Silver Moth",
    "shop": false,
    "goldPerm": 825000,
    "cashPerm": 8250,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00122.png"
  },
  {
    "id": 172,
    "asset": 123,
    "type": "h",
    "gender": "m",
    "name": "Magic Pierrot",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 29,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00123.png"
  },
  {
    "id": 173,
    "asset": 124,
    "type": "h",
    "gender": "m",
    "name": "Dios",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 31,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00124.png"
  },
  {
    "id": 174,
    "asset": 125,
    "type": "h",
    "gender": "m",
    "name": "Guardsman",
    "shop": false,
    "goldPerm": 825000,
    "cashPerm": 8250,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00125.png"
  },
  {
    "id": 175,
    "asset": 126,
    "type": "h",
    "gender": "m",
    "name": "Super Fly",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 42,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00126.png"
  },
  {
    "id": 176,
    "asset": 128,
    "type": "h",
    "gender": "m",
    "name": "Skeleton Halloween",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 22,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00128.png"
  },
  {
    "id": 177,
    "asset": 130,
    "type": "h",
    "gender": "m",
    "name": "Lion Mask",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "head",
    "frame": {
      "x": 51,
      "width": 46,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00130.png"
  },
  {
    "id": 178,
    "asset": 131,
    "type": "h",
    "gender": "m",
    "name": "Knight",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 29,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00131.png"
  },
  {
    "id": 179,
    "asset": 132,
    "type": "h",
    "gender": "m",
    "name": "Nightmare",
    "shop": false,
    "goldPerm": 415000,
    "cashPerm": 4150,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 35,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00132.png"
  },
  {
    "id": 180,
    "asset": 133,
    "type": "h",
    "gender": "m",
    "name": "Observador",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 32,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00133.png"
  },
  {
    "id": 181,
    "asset": 134,
    "type": "h",
    "gender": "m",
    "name": "Nyx Hero",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 29,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00134.png"
  },
  {
    "id": 182,
    "asset": 135,
    "type": "h",
    "gender": "m",
    "name": "Blade",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 49,
      "width": 42,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00135.png"
  },
  {
    "id": 183,
    "asset": 137,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Chinese Pierrot",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 46,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00137.png"
  },
  {
    "id": 184,
    "asset": 138,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Fish Warrior",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 23,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00138.png"
  },
  {
    "id": 185,
    "asset": 139,
    "type": "h",
    "gender": "m",
    "name": "Poseidon",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 34,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00139.png"
  },
  {
    "id": 186,
    "asset": 140,
    "type": "h",
    "gender": "m",
    "name": "Future Cop",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 32,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00140.png"
  },
  {
    "id": 187,
    "asset": 141,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Valentine 2006",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 29,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00141.png"
  },
  {
    "id": 188,
    "asset": 142,
    "type": "h",
    "gender": "m",
    "name": "Lion King",
    "shop": false,
    "goldPerm": 415000,
    "cashPerm": 4150,
    "category": "head",
    "frame": {
      "x": 48,
      "width": 45,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00142.png"
  },
  {
    "id": 189,
    "asset": 143,
    "type": "h",
    "gender": "m",
    "name": "Love Cupid",
    "shop": true,
    "goldPerm": 40000,
    "cashPerm": 400,
    "category": "head",
    "frame": {
      "x": 51,
      "width": 43,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00143.png"
  },
  {
    "id": 190,
    "asset": 144,
    "type": "h",
    "gender": "m",
    "name": "Short Track",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 30,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00144.png"
  },
  {
    "id": 191,
    "asset": 145,
    "type": "h",
    "gender": "m",
    "name": "Norway Warrior",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 39,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00145.png"
  },
  {
    "id": 192,
    "asset": 146,
    "type": "h",
    "gender": "m",
    "name": "Honey Bee",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 28,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00146.png"
  },
  {
    "id": 193,
    "asset": 147,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Easter Bunny",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00147.png"
  },
  {
    "id": 194,
    "asset": 148,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Celestial Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 49,
      "width": 43,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00148.png"
  },
  {
    "id": 195,
    "asset": 149,
    "type": "h",
    "gender": "m",
    "name": "Ent Warrior",
    "shop": false,
    "goldPerm": 565000,
    "cashPerm": 5650,
    "category": "head",
    "frame": {
      "x": 58,
      "width": 59,
      "height": 59
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00149.png"
  },
  {
    "id": 196,
    "asset": 150,
    "type": "h",
    "gender": "m",
    "name": "Cleric",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 26,
      "width": 23,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00150.png"
  },
  {
    "id": 197,
    "asset": 285,
    "type": "h",
    "gender": "m",
    "name": "GM",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 32,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00285.png"
  },
  {
    "id": 198,
    "asset": 632,
    "type": "h",
    "gender": "m",
    "name": "DN",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 28,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00632.png"
  },
  {
    "id": 199,
    "asset": 3,
    "type": "h",
    "gender": "f",
    "name": "Flower Pin",
    "shop": false,
    "goldPerm": 8000,
    "cashPerm": 80,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00003.png"
  },
  {
    "id": 200,
    "asset": 5,
    "type": "h",
    "gender": "f",
    "name": "Pirate Hat",
    "shop": false,
    "goldPerm": 15000,
    "cashPerm": 150,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 36,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00005.png"
  },
  {
    "id": 201,
    "asset": 6,
    "type": "h",
    "gender": "f",
    "name": "Pucca Hair",
    "shop": false,
    "goldPerm": 7000,
    "cashPerm": 70,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 33,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00006.png"
  },
  {
    "id": 202,
    "asset": 10,
    "type": "h",
    "gender": "f",
    "name": "RedDevil Hood",
    "shop": false,
    "goldPerm": 4000,
    "cashPerm": 40,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 24,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00010.png"
  },
  {
    "id": 203,
    "asset": 13,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Soccer Hat",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 26,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00013.png"
  },
  {
    "id": 204,
    "asset": 21,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Friendship",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 23,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00021.png"
  },
  {
    "id": 205,
    "asset": 24,
    "type": "h",
    "gender": "f",
    "name": "Marine Helmet",
    "shop": false,
    "goldPerm": 115000,
    "cashPerm": 1150,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 32,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00024.png"
  },
  {
    "id": 206,
    "asset": 31,
    "type": "h",
    "gender": "f",
    "name": "Indian Hair",
    "shop": false,
    "goldPerm": 150000,
    "cashPerm": 1500,
    "category": "head",
    "frame": {
      "x": 26,
      "width": 24,
      "height": 42
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00031.png"
  },
  {
    "id": 207,
    "asset": 33,
    "type": "h",
    "gender": "f",
    "name": "Hawaiian Hair",
    "shop": false,
    "goldPerm": 115000,
    "cashPerm": 1150,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00033.png"
  },
  {
    "id": 208,
    "asset": 36,
    "type": "h",
    "gender": "f",
    "name": "Crocodile",
    "shop": false,
    "goldPerm": 150000,
    "cashPerm": 1500,
    "category": "head",
    "frame": {
      "x": 33,
      "width": 40,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00036.png"
  },
  {
    "id": 209,
    "asset": 49,
    "type": "h",
    "gender": "f",
    "name": "Baseball Cap",
    "shop": false,
    "goldPerm": 175000,
    "cashPerm": 1750,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 37,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00049.png"
  },
  {
    "id": 210,
    "asset": 53,
    "type": "h",
    "gender": "f",
    "name": "Hip-Hop Hair",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 26,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00053.png"
  },
  {
    "id": 211,
    "asset": 57,
    "type": "h",
    "gender": "f",
    "name": "Cat Head",
    "shop": false,
    "goldPerm": 150000,
    "cashPerm": 1500,
    "category": "head",
    "frame": {
      "x": 28,
      "width": 26,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00057.png"
  },
  {
    "id": 212,
    "asset": 72,
    "type": "h",
    "gender": "f",
    "name": "Chief Hair",
    "shop": false,
    "goldPerm": 900000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 41,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00072.png"
  },
  {
    "id": 213,
    "asset": 73,
    "type": "h",
    "gender": "f",
    "name": "Fireman Helmet",
    "shop": false,
    "goldPerm": 495000,
    "cashPerm": 4950,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 32,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00073.png"
  },
  {
    "id": 214,
    "asset": 74,
    "type": "h",
    "gender": "f",
    "name": "Panda Hat",
    "shop": false,
    "goldPerm": 680000,
    "cashPerm": 6800,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 34,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00074.png"
  },
  {
    "id": 215,
    "asset": 76,
    "type": "h",
    "gender": "f",
    "name": "Frankenstein",
    "shop": false,
    "goldPerm": 730000,
    "cashPerm": 7300,
    "category": "head",
    "frame": {
      "x": 49,
      "width": 46,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00076.png"
  },
  {
    "id": 216,
    "asset": 78,
    "type": "h",
    "gender": "f",
    "name": "Angel of Death",
    "shop": false,
    "goldPerm": 415000,
    "cashPerm": 4150,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00078.png"
  },
  {
    "id": 217,
    "asset": 79,
    "type": "h",
    "gender": "f",
    "name": "Metallic Armor",
    "shop": false,
    "goldPerm": 355000,
    "cashPerm": 3550,
    "category": "head",
    "frame": {
      "x": 33,
      "width": 39,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00079.png"
  },
  {
    "id": 218,
    "asset": 80,
    "type": "h",
    "gender": "f",
    "name": "Scarecrow Girl",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 50,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00080.png"
  },
  {
    "id": 219,
    "asset": 81,
    "type": "h",
    "gender": "f",
    "name": "Creature Pink",
    "shop": false,
    "goldPerm": 695000,
    "cashPerm": 6950,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 40,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00081.png"
  },
  {
    "id": 220,
    "asset": 82,
    "type": "h",
    "gender": "f",
    "name": "Princess Mermaid",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 30,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00082.png"
  },
  {
    "id": 221,
    "asset": 85,
    "type": "h",
    "gender": "f",
    "name": "Viking",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 38,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00085.png"
  },
  {
    "id": 222,
    "asset": 87,
    "type": "h",
    "gender": "f",
    "name": "Elvis Hair",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 36,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00087.png"
  },
  {
    "id": 223,
    "asset": 90,
    "type": "h",
    "gender": "f",
    "name": "Musketeer",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "head",
    "frame": {
      "x": 54,
      "width": 40,
      "height": 42
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00090.png"
  },
  {
    "id": 224,
    "asset": 94,
    "type": "h",
    "gender": "f",
    "name": "Indian Chief(H)",
    "shop": false,
    "goldPerm": 1125000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 48,
      "width": 39,
      "height": 67
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00094.png"
  },
  {
    "id": 225,
    "asset": 96,
    "type": "h",
    "gender": "f",
    "name": "The Great General",
    "shop": false,
    "goldPerm": 825000,
    "cashPerm": 8250,
    "category": "head",
    "frame": {
      "x": 53,
      "width": 37,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00096.png"
  },
  {
    "id": 226,
    "asset": 97,
    "type": "h",
    "gender": "f",
    "name": "General",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 29,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00097.png"
  },
  {
    "id": 227,
    "asset": 98,
    "type": "h",
    "gender": "f",
    "name": "Kangsi",
    "shop": false,
    "goldPerm": 505000,
    "cashPerm": 5050,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 27,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00098.png"
  },
  {
    "id": 228,
    "asset": 99,
    "type": "h",
    "gender": "f",
    "name": "Archangel II",
    "shop": false,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 41,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00099.png"
  },
  {
    "id": 229,
    "asset": 100,
    "type": "h",
    "gender": "f",
    "name": "Insect Warrior",
    "shop": false,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 34,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00100.png"
  },
  {
    "id": 230,
    "asset": 101,
    "type": "h",
    "gender": "f",
    "name": "Black Wizard",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 58,
      "width": 43,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00101.png"
  },
  {
    "id": 231,
    "asset": 102,
    "type": "h",
    "gender": "f",
    "name": "Anubis",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 27,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00102.png"
  },
  {
    "id": 232,
    "asset": 103,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Snowman",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 26,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00103.png"
  },
  {
    "id": 233,
    "asset": 104,
    "type": "h",
    "gender": "f",
    "name": "Medic",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 28,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00104.png"
  },
  {
    "id": 234,
    "asset": 105,
    "type": "h",
    "gender": "f",
    "name": "Cyber Rabbit",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 35,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00105.png"
  },
  {
    "id": 235,
    "asset": 106,
    "type": "h",
    "gender": "f",
    "name": "Uma Hair",
    "shop": false,
    "goldPerm": 23000,
    "cashPerm": 230,
    "category": "head",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00106.png"
  },
  {
    "id": 236,
    "asset": 107,
    "type": "h",
    "gender": "f",
    "name": "Bat Mask",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 21,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00107.png"
  },
  {
    "id": 237,
    "asset": 108,
    "type": "h",
    "gender": "f",
    "name": "Ski Costume",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 30,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00108.png"
  },
  {
    "id": 238,
    "asset": 110,
    "type": "h",
    "gender": "f",
    "name": "Furry Cat Party Dress",
    "shop": false,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "head",
    "frame": {
      "x": 28,
      "width": 31,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00110.png"
  },
  {
    "id": 239,
    "asset": 111,
    "type": "h",
    "gender": "f",
    "name": "Furry Puppy Party Dress",
    "shop": false,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 30,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00111.png"
  },
  {
    "id": 240,
    "asset": 115,
    "type": "h",
    "gender": "f",
    "name": "Silk Helm",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 33,
      "width": 26,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00115.png"
  },
  {
    "id": 241,
    "asset": 117,
    "type": "h",
    "gender": "f",
    "name": "Dragon Helm",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 33,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00117.png"
  },
  {
    "id": 242,
    "asset": 121,
    "type": "h",
    "gender": "f",
    "name": "(RARE) DragonBound 1",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 47,
      "width": 45,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00121.png"
  },
  {
    "id": 243,
    "asset": 125,
    "type": "h",
    "gender": "f",
    "name": "(RARE) WOWLG",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 31,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00125.png"
  },
  {
    "id": 244,
    "asset": 126,
    "type": "h",
    "gender": "f",
    "name": "Silver Moth",
    "shop": false,
    "goldPerm": 825000,
    "cashPerm": 8250,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 36,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00126.png"
  },
  {
    "id": 245,
    "asset": 127,
    "type": "h",
    "gender": "f",
    "name": "Magic Pierrot",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00127.png"
  },
  {
    "id": 246,
    "asset": 128,
    "type": "h",
    "gender": "f",
    "name": "Dios",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 33,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00128.png"
  },
  {
    "id": 247,
    "asset": 130,
    "type": "h",
    "gender": "f",
    "name": "Super Fly",
    "shop": false,
    "goldPerm": 2000000,
    "cashPerm": 8888,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 39,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00130.png"
  },
  {
    "id": 248,
    "asset": 132,
    "type": "h",
    "gender": "f",
    "name": "Skeleton Halloween",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 23,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00132.png"
  },
  {
    "id": 249,
    "asset": 134,
    "type": "h",
    "gender": "f",
    "name": "Lion Mask",
    "shop": false,
    "goldPerm": 490000,
    "cashPerm": 4900,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 46,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00134.png"
  },
  {
    "id": 250,
    "asset": 135,
    "type": "h",
    "gender": "f",
    "name": "Knight",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 29,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00135.png"
  },
  {
    "id": 251,
    "asset": 136,
    "type": "h",
    "gender": "f",
    "name": "Nightmare",
    "shop": false,
    "goldPerm": 415000,
    "cashPerm": 4150,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 36,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00136.png"
  },
  {
    "id": 252,
    "asset": 137,
    "type": "h",
    "gender": "f",
    "name": "Observador",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 29,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00137.png"
  },
  {
    "id": 253,
    "asset": 138,
    "type": "h",
    "gender": "f",
    "name": "Nyx Hero",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 43,
      "width": 32,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00138.png"
  },
  {
    "id": 254,
    "asset": 139,
    "type": "h",
    "gender": "f",
    "name": "Blade",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 49,
      "width": 41,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00139.png"
  },
  {
    "id": 255,
    "asset": 140,
    "type": "h",
    "gender": "f",
    "name": "Alice",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 27,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00140.png"
  },
  {
    "id": 256,
    "asset": 141,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Chinese Pierrot",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 40,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00141.png"
  },
  {
    "id": 257,
    "asset": 142,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Fish Warrior",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 25,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00142.png"
  },
  {
    "id": 258,
    "asset": 143,
    "type": "h",
    "gender": "f",
    "name": "Poseidon",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 42,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00143.png"
  },
  {
    "id": 259,
    "asset": 144,
    "type": "h",
    "gender": "f",
    "name": "Future Cop",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 33,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00144.png"
  },
  {
    "id": 260,
    "asset": 145,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Valentine 2006",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 46,
      "width": 52,
      "height": 53
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00145.png"
  },
  {
    "id": 261,
    "asset": 147,
    "type": "h",
    "gender": "f",
    "name": "Love Cupid",
    "shop": true,
    "goldPerm": 40000,
    "cashPerm": 400,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 36,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00147.png"
  },
  {
    "id": 262,
    "asset": 149,
    "type": "h",
    "gender": "f",
    "name": "Norway Warrior",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 39,
      "height": 49
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00149.png"
  },
  {
    "id": 263,
    "asset": 150,
    "type": "h",
    "gender": "f",
    "name": "Honey Bee",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 29,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00150.png"
  },
  {
    "id": 264,
    "asset": 151,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Easter Bunny",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 36,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00151.png"
  },
  {
    "id": 265,
    "asset": 122,
    "type": "h",
    "gender": "f",
    "name": "(RARE) DragonBound 2",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 34,
      "height": 57
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00122.png"
  },
  {
    "id": 266,
    "asset": 19,
    "type": "b",
    "gender": "m",
    "name": "(RARE) FriendShip A",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00019.png"
  },
  {
    "id": 267,
    "asset": 65,
    "type": "b",
    "gender": "m",
    "name": "Muay Thai Clothing",
    "shop": false,
    "goldPerm": 295000,
    "cashPerm": 2950,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00065.png"
  },
  {
    "id": 268,
    "asset": 66,
    "type": "b",
    "gender": "m",
    "name": "Elf Clothing A",
    "shop": false,
    "goldPerm": 345000,
    "cashPerm": 3450,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00066.png"
  },
  {
    "id": 269,
    "asset": 67,
    "type": "b",
    "gender": "m",
    "name": "Ice Hockey Uniform",
    "shop": false,
    "goldPerm": 415000,
    "cashPerm": 4150,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00067.png"
  },
  {
    "id": 270,
    "asset": 68,
    "type": "b",
    "gender": "m",
    "name": "Rocker Suit",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 30,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00068.png"
  },
  {
    "id": 271,
    "asset": 69,
    "type": "b",
    "gender": "m",
    "name": "Kendo Uniform",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00069.png"
  },
  {
    "id": 272,
    "asset": 70,
    "type": "b",
    "gender": "m",
    "name": "Fireman Uniform",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00070.png"
  },
  {
    "id": 273,
    "asset": 73,
    "type": "b",
    "gender": "m",
    "name": "Frankenstein",
    "shop": false,
    "goldPerm": 280000,
    "cashPerm": 2800,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00073.png"
  },
  {
    "id": 274,
    "asset": 74,
    "type": "b",
    "gender": "m",
    "name": "Skeleton",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 39,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00074.png"
  },
  {
    "id": 275,
    "asset": 75,
    "type": "b",
    "gender": "m",
    "name": "Angel of Death",
    "shop": false,
    "goldPerm": 355000,
    "cashPerm": 3550,
    "category": "body",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00075.png"
  },
  {
    "id": 276,
    "asset": 76,
    "type": "b",
    "gender": "m",
    "name": "Metallic Armor",
    "shop": false,
    "goldPerm": 320000,
    "cashPerm": 3200,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00076.png"
  },
  {
    "id": 277,
    "asset": 77,
    "type": "b",
    "gender": "m",
    "name": "Scarecrow Boy",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00077.png"
  },
  {
    "id": 278,
    "asset": 78,
    "type": "b",
    "gender": "m",
    "name": "Creature Violet",
    "shop": false,
    "goldPerm": 525000,
    "cashPerm": 5250,
    "category": "body",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00078.png"
  },
  {
    "id": 279,
    "asset": 79,
    "type": "b",
    "gender": "m",
    "name": "Prince Mermaid",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "body",
    "frame": {
      "x": 38,
      "width": 37,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00079.png"
  },
  {
    "id": 280,
    "asset": 80,
    "type": "b",
    "gender": "m",
    "name": "Ocean King",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00080.png"
  },
  {
    "id": 281,
    "asset": 81,
    "type": "b",
    "gender": "m",
    "name": "Dracula",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00081.png"
  },
  {
    "id": 282,
    "asset": 82,
    "type": "b",
    "gender": "m",
    "name": "Viking",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00082.png"
  },
  {
    "id": 283,
    "asset": 83,
    "type": "b",
    "gender": "m",
    "name": "Elvis Jumpsuit",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00083.png"
  },
  {
    "id": 284,
    "asset": 84,
    "type": "b",
    "gender": "m",
    "name": "Statue of Liberty",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00084.png"
  },
  {
    "id": 285,
    "asset": 85,
    "type": "b",
    "gender": "m",
    "name": "Latin Clothing",
    "shop": false,
    "goldPerm": 415000,
    "cashPerm": 4150,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00085.png"
  },
  {
    "id": 286,
    "asset": 86,
    "type": "b",
    "gender": "m",
    "name": "Musketeer",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00086.png"
  },
  {
    "id": 287,
    "asset": 87,
    "type": "b",
    "gender": "m",
    "name": "Persian king",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00087.png"
  },
  {
    "id": 288,
    "asset": 89,
    "type": "b",
    "gender": "m",
    "name": "Shamanist",
    "shop": false,
    "goldPerm": 355000,
    "cashPerm": 3550,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00089.png"
  },
  {
    "id": 289,
    "asset": 90,
    "type": "b",
    "gender": "m",
    "name": "Indian Chief",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00090.png"
  },
  {
    "id": 290,
    "asset": 91,
    "type": "b",
    "gender": "m",
    "name": "Celestial Warrior",
    "shop": false,
    "goldPerm": 280000,
    "cashPerm": 2800,
    "category": "body",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00091.png"
  },
  {
    "id": 291,
    "asset": 92,
    "type": "b",
    "gender": "m",
    "name": "The Great General",
    "shop": false,
    "goldPerm": 675000,
    "cashPerm": 6750,
    "category": "body",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00092.png"
  },
  {
    "id": 292,
    "asset": 93,
    "type": "b",
    "gender": "m",
    "name": "General",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00093.png"
  },
  {
    "id": 293,
    "asset": 94,
    "type": "b",
    "gender": "m",
    "name": "Kangsi",
    "shop": false,
    "goldPerm": 470000,
    "cashPerm": 4700,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00094.png"
  },
  {
    "id": 294,
    "asset": 95,
    "type": "b",
    "gender": "m",
    "name": "Archangel II",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 58,
      "width": 57,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00095.png"
  },
  {
    "id": 295,
    "asset": 96,
    "type": "b",
    "gender": "m",
    "name": "Insect Warrior",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00096.png"
  },
  {
    "id": 296,
    "asset": 97,
    "type": "b",
    "gender": "m",
    "name": "Black Wizard",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 30,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00097.png"
  },
  {
    "id": 297,
    "asset": 98,
    "type": "b",
    "gender": "m",
    "name": "Anubis",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00098.png"
  },
  {
    "id": 298,
    "asset": 99,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Snowman",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 30,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00099.png"
  },
  {
    "id": 299,
    "asset": 100,
    "type": "b",
    "gender": "m",
    "name": "Medic",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00100.png"
  },
  {
    "id": 300,
    "asset": 101,
    "type": "b",
    "gender": "m",
    "name": "Cyber Rabbit",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00101.png"
  },
  {
    "id": 301,
    "asset": 103,
    "type": "b",
    "gender": "m",
    "name": "Cyber Police",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00103.png"
  },
  {
    "id": 302,
    "asset": 108,
    "type": "b",
    "gender": "m",
    "name": "Cleric",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00108.png"
  },
  {
    "id": 303,
    "asset": 111,
    "type": "b",
    "gender": "m",
    "name": "Legendary Armor",
    "shop": false,
    "goldPerm": 525000,
    "cashPerm": 5250,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00111.png"
  },
  {
    "id": 304,
    "asset": 112,
    "type": "b",
    "gender": "m",
    "name": "Dragon Armor",
    "shop": false,
    "goldPerm": 525000,
    "cashPerm": 5250,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00112.png"
  },
  {
    "id": 305,
    "asset": 113,
    "type": "b",
    "gender": "m",
    "name": "Thunderhawk Armor",
    "shop": false,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 29,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00113.png"
  },
  {
    "id": 306,
    "asset": 118,
    "type": "b",
    "gender": "m",
    "name": "Batman",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00118.png"
  },
  {
    "id": 307,
    "asset": 119,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Invisible",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00119.png"
  },
  {
    "id": 308,
    "asset": 121,
    "type": "b",
    "gender": "m",
    "name": "(RARE) WOWLG",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00121.png"
  },
  {
    "id": 309,
    "asset": 122,
    "type": "b",
    "gender": "m",
    "name": "Silver Moth",
    "shop": false,
    "goldPerm": 675000,
    "cashPerm": 6750,
    "category": "body",
    "frame": {
      "x": 53,
      "width": 52,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00122.png"
  },
  {
    "id": 310,
    "asset": 123,
    "type": "b",
    "gender": "m",
    "name": "Magic Pierrot",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00123.png"
  },
  {
    "id": 311,
    "asset": 126,
    "type": "b",
    "gender": "m",
    "name": "Super Fly",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00126.png"
  },
  {
    "id": 312,
    "asset": 127,
    "type": "b",
    "gender": "m",
    "name": "Bikini",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00127.png"
  },
  {
    "id": 313,
    "asset": 128,
    "type": "b",
    "gender": "m",
    "name": "Skeleton Halloween",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00128.png"
  },
  {
    "id": 314,
    "asset": 131,
    "type": "b",
    "gender": "m",
    "name": "Knight",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00131.png"
  },
  {
    "id": 315,
    "asset": 132,
    "type": "b",
    "gender": "m",
    "name": "Nightmare",
    "shop": false,
    "goldPerm": 280000,
    "cashPerm": 2800,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00132.png"
  },
  {
    "id": 316,
    "asset": 133,
    "type": "b",
    "gender": "m",
    "name": "Observador",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00133.png"
  },
  {
    "id": 317,
    "asset": 134,
    "type": "b",
    "gender": "m",
    "name": "Nyx Hero",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00134.png"
  },
  {
    "id": 318,
    "asset": 135,
    "type": "b",
    "gender": "m",
    "name": "Blade",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 56,
      "width": 55,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00135.png"
  },
  {
    "id": 319,
    "asset": 137,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Chinese Pierrot",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00137.png"
  },
  {
    "id": 320,
    "asset": 138,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Fish Warrior",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00138.png"
  },
  {
    "id": 321,
    "asset": 139,
    "type": "b",
    "gender": "m",
    "name": "Poseidon",
    "shop": false,
    "goldPerm": 225000,
    "cashPerm": 2250,
    "category": "body",
    "frame": {
      "x": 32,
      "width": 30,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00139.png"
  },
  {
    "id": 322,
    "asset": 140,
    "type": "b",
    "gender": "m",
    "name": "Future Cop",
    "shop": false,
    "goldPerm": 225000,
    "cashPerm": 2250,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00140.png"
  },
  {
    "id": 323,
    "asset": 141,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Valentine 2006",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00141.png"
  },
  {
    "id": 324,
    "asset": 143,
    "type": "b",
    "gender": "m",
    "name": "Love Cupid",
    "shop": true,
    "goldPerm": 40000,
    "cashPerm": 400,
    "category": "body",
    "frame": {
      "x": 51,
      "width": 50,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00143.png"
  },
  {
    "id": 325,
    "asset": 146,
    "type": "b",
    "gender": "m",
    "name": "Honey Bee",
    "shop": false,
    "goldPerm": 45000,
    "cashPerm": 450,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00146.png"
  },
  {
    "id": 326,
    "asset": 147,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Easter Bunny",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 34,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00147.png"
  },
  {
    "id": 327,
    "asset": 285,
    "type": "b",
    "gender": "m",
    "name": "GM",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 48,
      "width": 46,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00285.png"
  },
  {
    "id": 328,
    "asset": 632,
    "type": "b",
    "gender": "m",
    "name": "DN",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00632.png"
  },
  {
    "id": 329,
    "asset": 20,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Friendship A",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00020.png"
  },
  {
    "id": 330,
    "asset": 68,
    "type": "b",
    "gender": "f",
    "name": "Rocker Suit",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 29,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00068.png"
  },
  {
    "id": 331,
    "asset": 69,
    "type": "b",
    "gender": "f",
    "name": "Kendo Uniform",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00069.png"
  },
  {
    "id": 332,
    "asset": 70,
    "type": "b",
    "gender": "f",
    "name": "Fireman Uniform",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00070.png"
  },
  {
    "id": 333,
    "asset": 73,
    "type": "b",
    "gender": "f",
    "name": "Frankenstein",
    "shop": false,
    "goldPerm": 280000,
    "cashPerm": 2800,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00073.png"
  },
  {
    "id": 334,
    "asset": 74,
    "type": "b",
    "gender": "f",
    "name": "Skeleton",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00074.png"
  },
  {
    "id": 335,
    "asset": 75,
    "type": "b",
    "gender": "f",
    "name": "Angel of Death",
    "shop": false,
    "goldPerm": 355000,
    "cashPerm": 3550,
    "category": "body",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00075.png"
  },
  {
    "id": 336,
    "asset": 76,
    "type": "b",
    "gender": "f",
    "name": "Metallic Armor",
    "shop": false,
    "goldPerm": 320000,
    "cashPerm": 3200,
    "category": "body",
    "frame": {
      "x": 38,
      "width": 37,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00076.png"
  },
  {
    "id": 337,
    "asset": 77,
    "type": "b",
    "gender": "f",
    "name": "Scarecrow Girl",
    "shop": false,
    "goldPerm": 190000,
    "cashPerm": 1900,
    "category": "body",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00077.png"
  },
  {
    "id": 338,
    "asset": 78,
    "type": "b",
    "gender": "f",
    "name": "Creature Pink",
    "shop": false,
    "goldPerm": 525000,
    "cashPerm": 5250,
    "category": "body",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00078.png"
  },
  {
    "id": 339,
    "asset": 79,
    "type": "b",
    "gender": "f",
    "name": "Princess Mermaid",
    "shop": false,
    "goldPerm": 340000,
    "cashPerm": 3400,
    "category": "body",
    "frame": {
      "x": 46,
      "width": 44,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00079.png"
  },
  {
    "id": 340,
    "asset": 80,
    "type": "b",
    "gender": "f",
    "name": "Sky Goddess",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00080.png"
  },
  {
    "id": 341,
    "asset": 81,
    "type": "b",
    "gender": "f",
    "name": "Dracula",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 30,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00081.png"
  },
  {
    "id": 342,
    "asset": 82,
    "type": "b",
    "gender": "f",
    "name": "Viking",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00082.png"
  },
  {
    "id": 343,
    "asset": 83,
    "type": "b",
    "gender": "f",
    "name": "Elvis Jumpsuit",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00083.png"
  },
  {
    "id": 344,
    "asset": 84,
    "type": "b",
    "gender": "f",
    "name": "Statue of Liberty",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00084.png"
  },
  {
    "id": 345,
    "asset": 89,
    "type": "b",
    "gender": "f",
    "name": "Shamanist",
    "shop": false,
    "goldPerm": 355000,
    "cashPerm": 3550,
    "category": "body",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00089.png"
  },
  {
    "id": 346,
    "asset": 90,
    "type": "b",
    "gender": "f",
    "name": "Indian Chief",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00090.png"
  },
  {
    "id": 347,
    "asset": 91,
    "type": "b",
    "gender": "f",
    "name": "Jr. Wizard",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00091.png"
  },
  {
    "id": 348,
    "asset": 92,
    "type": "b",
    "gender": "f",
    "name": "The Great General",
    "shop": false,
    "goldPerm": 675000,
    "cashPerm": 6750,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 33,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00092.png"
  },
  {
    "id": 349,
    "asset": 93,
    "type": "b",
    "gender": "f",
    "name": "General",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 31,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00093.png"
  },
  {
    "id": 350,
    "asset": 94,
    "type": "b",
    "gender": "f",
    "name": "Kangsi",
    "shop": false,
    "goldPerm": 470000,
    "cashPerm": 4700,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00094.png"
  },
  {
    "id": 351,
    "asset": 95,
    "type": "b",
    "gender": "f",
    "name": "Archangel II",
    "shop": false,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 57,
      "width": 55,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00095.png"
  },
  {
    "id": 352,
    "asset": 96,
    "type": "b",
    "gender": "f",
    "name": "Insect Warrior",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00096.png"
  },
  {
    "id": 353,
    "asset": 97,
    "type": "b",
    "gender": "f",
    "name": "Black Wizard",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00097.png"
  },
  {
    "id": 354,
    "asset": 98,
    "type": "b",
    "gender": "f",
    "name": "Anubis",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00098.png"
  },
  {
    "id": 355,
    "asset": 99,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Snowman",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 28,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00099.png"
  },
  {
    "id": 356,
    "asset": 100,
    "type": "b",
    "gender": "f",
    "name": "Medic",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00100.png"
  },
  {
    "id": 357,
    "asset": 101,
    "type": "b",
    "gender": "f",
    "name": "Cyber Rabbit",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00101.png"
  },
  {
    "id": 358,
    "asset": 102,
    "type": "b",
    "gender": "f",
    "name": "Napoleon",
    "shop": false,
    "goldPerm": 1500000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00102.png"
  },
  {
    "id": 359,
    "asset": 103,
    "type": "b",
    "gender": "f",
    "name": "Mr. Sushi",
    "shop": false,
    "goldPerm": 225000,
    "cashPerm": 2250,
    "category": "body",
    "frame": {
      "x": 60,
      "width": 59,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00103.png"
  },
  {
    "id": 360,
    "asset": 104,
    "type": "b",
    "gender": "f",
    "name": "Ski Costume",
    "shop": false,
    "goldPerm": 280000,
    "cashPerm": 2800,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00104.png"
  },
  {
    "id": 361,
    "asset": 110,
    "type": "b",
    "gender": "f",
    "name": "Silk Armor",
    "shop": false,
    "goldPerm": 525000,
    "cashPerm": 5250,
    "category": "body",
    "frame": {
      "x": 52,
      "width": 51,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00110.png"
  },
  {
    "id": 362,
    "asset": 112,
    "type": "b",
    "gender": "f",
    "name": "Dragon Armor",
    "shop": false,
    "goldPerm": 525000,
    "cashPerm": 5250,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00112.png"
  },
  {
    "id": 363,
    "asset": 119,
    "type": "b",
    "gender": "f",
    "name": "Cyber Police",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00119.png"
  },
  {
    "id": 364,
    "asset": 121,
    "type": "b",
    "gender": "f",
    "name": "(RARE) WOWLG",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00121.png"
  },
  {
    "id": 365,
    "asset": 122,
    "type": "b",
    "gender": "f",
    "name": "Silver Moth",
    "shop": false,
    "goldPerm": 675000,
    "cashPerm": 6750,
    "category": "body",
    "frame": {
      "x": 46,
      "width": 45,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00122.png"
  },
  {
    "id": 366,
    "asset": 126,
    "type": "b",
    "gender": "f",
    "name": "Super Fly",
    "shop": false,
    "goldPerm": 940000,
    "cashPerm": 8888,
    "category": "body",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00126.png"
  },
  {
    "id": 367,
    "asset": 127,
    "type": "b",
    "gender": "f",
    "name": "Bikini",
    "shop": false,
    "goldPerm": 280000,
    "cashPerm": 2800,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00127.png"
  },
  {
    "id": 368,
    "asset": 128,
    "type": "b",
    "gender": "f",
    "name": "Skeleton Halloween",
    "shop": false,
    "goldPerm": 265000,
    "cashPerm": 2650,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00128.png"
  },
  {
    "id": 369,
    "asset": 130,
    "type": "b",
    "gender": "f",
    "name": "Lion Mask",
    "shop": false,
    "goldPerm": 450000,
    "cashPerm": 4500,
    "category": "body",
    "frame": {
      "x": 42,
      "width": 42,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00130.png"
  },
  {
    "id": 370,
    "asset": 131,
    "type": "b",
    "gender": "f",
    "name": "Knight",
    "shop": false,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 30,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00131.png"
  },
  {
    "id": 371,
    "asset": 132,
    "type": "b",
    "gender": "f",
    "name": "Nightmare",
    "shop": false,
    "goldPerm": 280000,
    "cashPerm": 2800,
    "category": "body",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00132.png"
  },
  {
    "id": 372,
    "asset": 133,
    "type": "b",
    "gender": "f",
    "name": "Observador",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00133.png"
  },
  {
    "id": 373,
    "asset": 134,
    "type": "b",
    "gender": "f",
    "name": "Nyx Hero",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 40,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00134.png"
  },
  {
    "id": 374,
    "asset": 135,
    "type": "b",
    "gender": "f",
    "name": "Blade",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 57,
      "width": 56,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00135.png"
  },
  {
    "id": 375,
    "asset": 137,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Chinese Pierrot",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 36,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00137.png"
  },
  {
    "id": 376,
    "asset": 138,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Fish Warrior",
    "shop": false,
    "goldPerm": 4000000,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00138.png"
  },
  {
    "id": 377,
    "asset": 139,
    "type": "b",
    "gender": "f",
    "name": "Poseidon",
    "shop": false,
    "goldPerm": 225000,
    "cashPerm": 2250,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00139.png"
  },
  {
    "id": 378,
    "asset": 140,
    "type": "b",
    "gender": "f",
    "name": "Future Cop",
    "shop": false,
    "goldPerm": 225000,
    "cashPerm": 2250,
    "category": "body",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00140.png"
  },
  {
    "id": 379,
    "asset": 141,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Valentine 2006",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00141.png"
  },
  {
    "id": 380,
    "asset": 142,
    "type": "b",
    "gender": "f",
    "name": "Lion King",
    "shop": false,
    "goldPerm": 375000,
    "cashPerm": 3750,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00142.png"
  },
  {
    "id": 381,
    "asset": 143,
    "type": "b",
    "gender": "f",
    "name": "Love Cupid",
    "shop": true,
    "goldPerm": 40000,
    "cashPerm": 400,
    "category": "body",
    "frame": {
      "x": 49,
      "width": 48,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00143.png"
  },
  {
    "id": 382,
    "asset": 147,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Easter Bunny",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00147.png"
  },
  {
    "id": 383,
    "asset": 148,
    "type": "b",
    "gender": "f",
    "name": "Cheap N Lookin Good 1",
    "shop": false,
    "goldPerm": 5000,
    "cashPerm": 50,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00148.png"
  },
  {
    "id": 384,
    "asset": 149,
    "type": "b",
    "gender": "f",
    "name": "Cheap N Lookin Good 2",
    "shop": false,
    "goldPerm": 4000,
    "cashPerm": 40,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00149.png"
  },
  {
    "id": 385,
    "asset": 405,
    "type": "f",
    "gender": "m",
    "name": "GM",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 37,
      "width": 35,
      "height": 64
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00405.png"
  },
  {
    "id": 387,
    "asset": 684,
    "type": "f",
    "gender": "m",
    "name": "Facebook",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00684.png"
  },
  {
    "id": 388,
    "asset": 1000,
    "type": "f",
    "gender": "m",
    "name": "(RARE) Beta Flag",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf01000.png"
  },
  {
    "id": 455,
    "asset": 304,
    "type": "h",
    "gender": "m",
    "name": "Frozen Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9500,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 34,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh00304.png"
  },
  {
    "id": 456,
    "asset": 304,
    "type": "h",
    "gender": "f",
    "name": "Frozen Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9500,
    "category": "head",
    "frame": {
      "x": 52,
      "width": 48,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh00304.png"
  },
  {
    "id": 457,
    "asset": 304,
    "type": "b",
    "gender": "m",
    "name": "Frozen Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb00304.png"
  },
  {
    "id": 458,
    "asset": 304,
    "type": "b",
    "gender": "f",
    "name": "Frozen Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb00304.png"
  },
  {
    "id": 459,
    "asset": 40,
    "type": "g",
    "gender": "m",
    "name": "Phoenix",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9500,
    "category": "glasses",
    "frame": {
      "x": 74,
      "width": 75,
      "height": 83
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00040.png"
  },
  {
    "id": 460,
    "asset": 149,
    "type": "g",
    "gender": "m",
    "name": "Frozen Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 44,
      "width": 44,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg00149.png"
  },
  {
    "id": 461,
    "asset": 40,
    "type": "g",
    "gender": "f",
    "name": "Phoenix",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9500,
    "category": "glasses",
    "frame": {
      "x": 74,
      "width": 75,
      "height": 83
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00040.png"
  },
  {
    "id": 462,
    "asset": 149,
    "type": "g",
    "gender": "f",
    "name": "Frozen Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 44,
      "width": 44,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg00149.png"
  },
  {
    "id": 463,
    "asset": 422,
    "type": "f",
    "gender": "m",
    "name": "Frozen Warrior",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 79
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mf00422.png"
  },
  {
    "id": 470,
    "asset": 3005,
    "type": "h",
    "gender": "m",
    "name": "Snow Devil Head",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 42,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03005.png"
  },
  {
    "id": 471,
    "asset": 3006,
    "type": "h",
    "gender": "m",
    "name": "(SET) Luffy's Head",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03006.png"
  },
  {
    "id": 472,
    "asset": 3007,
    "type": "b",
    "gender": "m",
    "name": "(SET) Luffy's Body",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03007.png"
  },
  {
    "id": 473,
    "asset": 3008,
    "type": "f",
    "gender": "a",
    "name": "(SET) Luffy's Flag",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03008.png"
  },
  {
    "id": 476,
    "asset": 61,
    "type": "g",
    "gender": "a",
    "name": "Blue Phoenix",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "glasses",
    "frame": {
      "x": 70,
      "width": 72,
      "height": 83
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag00061.png"
  },
  {
    "id": 477,
    "asset": 130,
    "type": "g",
    "gender": "a",
    "name": "Skull Staff",
    "shop": false,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "glasses",
    "frame": {
      "x": 22,
      "width": 20,
      "height": 58
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag00130.png"
  },
  {
    "id": 494,
    "asset": 3027,
    "type": "b",
    "gender": "m",
    "name": "Snow Devil Body",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 48,
      "width": 47,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03027.png"
  },
  {
    "id": 496,
    "asset": 3029,
    "type": "g",
    "gender": "a",
    "name": "(SET) Luffy's Scar",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03029.png"
  },
  {
    "id": 498,
    "asset": 3031,
    "type": "h",
    "gender": "f",
    "name": "Pink Devil Head",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 42,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03031.png"
  },
  {
    "id": 499,
    "asset": 3032,
    "type": "f",
    "gender": "a",
    "name": "Love Monkey",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 14000,
    "category": "flag",
    "frame": {
      "x": 56,
      "width": 55,
      "height": 72
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03032.png"
  },
  {
    "id": 500,
    "asset": 3033,
    "type": "b",
    "gender": "f",
    "name": "Pink Devil Body",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 48,
      "width": 47,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03033.png"
  },
  {
    "id": 505,
    "asset": 3038,
    "type": "f",
    "gender": "a",
    "name": "Zombie Pirate",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 14000,
    "category": "flag",
    "frame": {
      "x": 79,
      "width": 78,
      "height": 79
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03038.png"
  },
  {
    "id": 508,
    "asset": 3041,
    "type": "f",
    "gender": "a",
    "name": "Rocker Boy",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "flag",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 52
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03041.png"
  },
  {
    "id": 509,
    "asset": 3042,
    "type": "f",
    "gender": "a",
    "name": "Pala",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "flag",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 60
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03042.png"
  },
  {
    "id": 510,
    "asset": 3043,
    "type": "f",
    "gender": "a",
    "name": "Dragon Murk",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 14000,
    "category": "flag",
    "frame": {
      "x": 84,
      "width": 83,
      "height": 60
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03043.png"
  },
  {
    "id": 519,
    "asset": 3052,
    "type": "f",
    "gender": "a",
    "name": "Gift",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 50,
      "width": 49,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03052.png"
  },
  {
    "id": 520,
    "asset": 3053,
    "type": "f",
    "gender": "a",
    "name": "Shenlong",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 14000,
    "category": "flag",
    "frame": {
      "x": 56,
      "width": 55,
      "height": 72
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03053.png"
  },
  {
    "id": 521,
    "asset": 3054,
    "type": "g",
    "gender": "m",
    "name": "Legendary Phoenix",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 62,
      "width": 62,
      "height": 75
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg03054.png"
  },
  {
    "id": 522,
    "asset": 3055,
    "type": "g",
    "gender": "f",
    "name": "Legendary Phoenix",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 63,
      "width": 62,
      "height": 84
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg03055.png"
  },
  {
    "id": 525,
    "asset": 3058,
    "type": "b",
    "gender": "f",
    "name": "Dark Witch",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03058.png"
  },
  {
    "id": 526,
    "asset": 3059,
    "type": "h",
    "gender": "f",
    "name": "Dark Witch",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 61,
      "width": 60,
      "height": 49
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03059.png"
  },
  {
    "id": 535,
    "asset": 3068,
    "type": "g",
    "gender": "a",
    "name": "D-Balls",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 6000,
    "category": "glasses",
    "frame": {
      "x": 14,
      "width": 24,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03068.png"
  },
  {
    "id": 537,
    "asset": 3070,
    "type": "h",
    "gender": "f",
    "name": "(SET) Vane-moon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 46,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03070.png"
  },
  {
    "id": 538,
    "asset": 3071,
    "type": "b",
    "gender": "f",
    "name": "(SET) Vane-moon",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "body",
    "frame": {
      "x": 48,
      "width": 47,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03071.png"
  },
  {
    "id": 539,
    "asset": 3072,
    "type": "g",
    "gender": "a",
    "name": "(SET) Vane-moon",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "glasses",
    "frame": {
      "x": 44,
      "width": 44,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03072.png"
  },
  {
    "id": 540,
    "asset": 3073,
    "type": "f",
    "gender": "a",
    "name": "(SET) Vane-moon",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "flag",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 65
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03073.png"
  },
  {
    "id": 543,
    "asset": 3076,
    "type": "h",
    "gender": "m",
    "name": "(SET) Goku",
    "shop": true,
    "goldPerm": 3000000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 42,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03076.png"
  },
  {
    "id": 544,
    "asset": 3077,
    "type": "b",
    "gender": "m",
    "name": "(SET) Goku",
    "shop": true,
    "goldPerm": 3000000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 0,
      "width": 26,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03077.png"
  },
  {
    "id": 545,
    "asset": 3078,
    "type": "g",
    "gender": "a",
    "name": "(SET) Goku",
    "shop": true,
    "goldPerm": 2000000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 121,
      "width": 120,
      "height": 51
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03078.png"
  },
  {
    "id": 546,
    "asset": 3079,
    "type": "f",
    "gender": "a",
    "name": "(SET) Goku",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 57,
      "width": 56,
      "height": 95
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03079.png"
  },
  {
    "id": 549,
    "asset": 3082,
    "type": "h",
    "gender": "m",
    "name": "(SET) Desert CVT",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 25,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03082.png"
  },
  {
    "id": 550,
    "asset": 3083,
    "type": "b",
    "gender": "m",
    "name": "(SET) Desert CVT",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03083.png"
  },
  {
    "id": 551,
    "asset": 3084,
    "type": "g",
    "gender": "a",
    "name": "(SET) Desert CVT",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 56,
      "width": 55,
      "height": 72
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03084.png"
  },
  {
    "id": 552,
    "asset": 3085,
    "type": "f",
    "gender": "a",
    "name": "(SET) Desert CVT",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03085.png"
  },
  {
    "id": 555,
    "asset": 3088,
    "type": "g",
    "gender": "a",
    "name": "Green Phoenix",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 71,
      "width": 70,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03088.png"
  },
  {
    "id": 558,
    "asset": 3091,
    "type": "g",
    "gender": "a",
    "name": "(RARE) Pokeball",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03091.png"
  },
  {
    "id": 559,
    "asset": 3092,
    "type": "h",
    "gender": "m",
    "name": "(RARE) Ash",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 42,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03092.png"
  },
  {
    "id": 560,
    "asset": 3093,
    "type": "b",
    "gender": "m",
    "name": "(RARE) Ash",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03093.png"
  },
  {
    "id": 561,
    "asset": 3094,
    "type": "f",
    "gender": "a",
    "name": "(RARE) Pika",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03094.png"
  },
  {
    "id": 563,
    "asset": 3096,
    "type": "f",
    "gender": "a",
    "name": "Kitten Cloud",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 75,
      "width": 74,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03096.png"
  },
  {
    "id": 565,
    "asset": 3098,
    "type": "f",
    "gender": "a",
    "name": "Charmander",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 44,
      "width": 44,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03098.png"
  },
  {
    "id": 567,
    "asset": 3100,
    "type": "h",
    "gender": "m",
    "name": "(SET) Naturo",
    "shop": true,
    "goldPerm": 4000000,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 34,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03100.png"
  },
  {
    "id": 568,
    "asset": 3101,
    "type": "b",
    "gender": "m",
    "name": "(SET) Naturo",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03101.png"
  },
  {
    "id": 569,
    "asset": 3102,
    "type": "g",
    "gender": "a",
    "name": "(SET) Naturo",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "glasses",
    "frame": {
      "x": 52,
      "width": 47,
      "height": 66
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03102.png"
  },
  {
    "id": 570,
    "asset": 3103,
    "type": "f",
    "gender": "a",
    "name": "(SET) Naturo",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 18,
      "width": 19,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03103.png"
  },
  {
    "id": 573,
    "asset": 3106,
    "type": "h",
    "gender": "f",
    "name": "(SET) Sakura",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 35,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03106.png"
  },
  {
    "id": 574,
    "asset": 3107,
    "type": "b",
    "gender": "f",
    "name": "(SET) Sakura",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03107.png"
  },
  {
    "id": 575,
    "asset": 3108,
    "type": "g",
    "gender": "a",
    "name": "(SET) Sakura",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "glasses",
    "frame": {
      "x": 15,
      "width": 15,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03108.png"
  },
  {
    "id": 576,
    "asset": 3109,
    "type": "f",
    "gender": "a",
    "name": "(SET) Sakura",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 46,
      "width": 44,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03109.png"
  },
  {
    "id": 579,
    "asset": 3112,
    "type": "h",
    "gender": "m",
    "name": "(SET) Kartoz",
    "shop": true,
    "goldPerm": 3300000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03112.png"
  },
  {
    "id": 580,
    "asset": 3113,
    "type": "b",
    "gender": "m",
    "name": "(SET) Kartoz",
    "shop": true,
    "goldPerm": 4000000,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03113.png"
  },
  {
    "id": 581,
    "asset": 3114,
    "type": "g",
    "gender": "a",
    "name": "(SET) Kartoz",
    "shop": true,
    "goldPerm": 3300000,
    "cashPerm": 10000,
    "category": "glasses",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 68
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03114.png"
  },
  {
    "id": 582,
    "asset": 3115,
    "type": "f",
    "gender": "a",
    "name": "(SET) Kartoz",
    "shop": true,
    "goldPerm": 4000000,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 51,
      "width": 50,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03115.png"
  },
  {
    "id": 604,
    "asset": 3137,
    "type": "h",
    "gender": "m",
    "name": "(SET) Thanatos",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03137.png"
  },
  {
    "id": 605,
    "asset": 3138,
    "type": "b",
    "gender": "m",
    "name": "(SET) Thanatos",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03138.png"
  },
  {
    "id": 606,
    "asset": 3139,
    "type": "f",
    "gender": "a",
    "name": "(SET) Thanatos",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 60,
      "width": 59,
      "height": 59
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03139.png"
  },
  {
    "id": 607,
    "asset": 3140,
    "type": "g",
    "gender": "a",
    "name": "Black Phoenix",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 63,
      "width": 62,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03140.png"
  },
  {
    "id": 608,
    "asset": 3141,
    "type": "h",
    "gender": "f",
    "name": "(SET) Rylai",
    "shop": true,
    "goldPerm": 4000000,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 42,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03141.png"
  },
  {
    "id": 609,
    "asset": 3142,
    "type": "b",
    "gender": "f",
    "name": "(SET) Rylai",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 38,
      "width": 37,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03142.png"
  },
  {
    "id": 610,
    "asset": 3143,
    "type": "g",
    "gender": "a",
    "name": "(SET) Rylai",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "glasses",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 65
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03143.png"
  },
  {
    "id": 611,
    "asset": 3144,
    "type": "f",
    "gender": "a",
    "name": "(SET) Rylai",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "flag",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 65
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03144.png"
  },
  {
    "id": 612,
    "asset": 3145,
    "type": "g",
    "gender": "a",
    "name": "Dark Magic",
    "shop": true,
    "goldPerm": 3300000,
    "cashPerm": 10000,
    "category": "glasses",
    "frame": {
      "x": 68,
      "width": 67,
      "height": 93
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03145.png"
  },
  {
    "id": 613,
    "asset": 3146,
    "type": "f",
    "gender": "a",
    "name": "Dark Magic",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 48,
      "width": 47,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03146.png"
  },
  {
    "id": 618,
    "asset": 3151,
    "type": "h",
    "gender": "f",
    "name": "(SET) Sakura Card Captor",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 58,
      "width": 57,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03151.png"
  },
  {
    "id": 619,
    "asset": 3152,
    "type": "b",
    "gender": "f",
    "name": "(SET) Sakura Card Captor",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03152.png"
  },
  {
    "id": 620,
    "asset": 3153,
    "type": "g",
    "gender": "a",
    "name": "(SET) Sakura Card Captor",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03153.png"
  },
  {
    "id": 621,
    "asset": 3154,
    "type": "f",
    "gender": "a",
    "name": "(SET) Sakura Card Captor",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03154.png"
  },
  {
    "id": 623,
    "asset": 3156,
    "type": "h",
    "gender": "m",
    "name": "Mummy",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03156.png"
  },
  {
    "id": 624,
    "asset": 3157,
    "type": "b",
    "gender": "m",
    "name": "Mummy",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03157.png"
  },
  {
    "id": 625,
    "asset": 3158,
    "type": "f",
    "gender": "a",
    "name": "Mummy",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 55
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03158.png"
  },
  {
    "id": 626,
    "asset": 3159,
    "type": "h",
    "gender": "m",
    "name": "(SET) Death Note",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 43,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03159.png"
  },
  {
    "id": 627,
    "asset": 3160,
    "type": "b",
    "gender": "m",
    "name": "(SET) Death Note",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 51,
      "width": 50,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03160.png"
  },
  {
    "id": 628,
    "asset": 3161,
    "type": "h",
    "gender": "m",
    "name": "(SET) Death Note 2",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "head",
    "frame": {
      "x": 54,
      "width": 53,
      "height": 54
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03161.png"
  },
  {
    "id": 629,
    "asset": 3162,
    "type": "b",
    "gender": "m",
    "name": "(SET) Death Note 2",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03162.png"
  },
  {
    "id": 630,
    "asset": 3163,
    "type": "h",
    "gender": "f",
    "name": "Teddy",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03163.png"
  },
  {
    "id": 631,
    "asset": 3164,
    "type": "b",
    "gender": "f",
    "name": "Teddy",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03164.png"
  },
  {
    "id": 632,
    "asset": 3165,
    "type": "h",
    "gender": "f",
    "name": "(SET) Witch",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "head",
    "frame": {
      "x": 54,
      "width": 53,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03165.png"
  },
  {
    "id": 633,
    "asset": 3166,
    "type": "b",
    "gender": "f",
    "name": "(SET) Witch",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "body",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03166.png"
  },
  {
    "id": 634,
    "asset": 3167,
    "type": "f",
    "gender": "a",
    "name": "(SET) Witch",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 6000,
    "category": "flag",
    "frame": {
      "x": 44,
      "width": 43,
      "height": 53
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03167.png"
  },
  {
    "id": 635,
    "asset": 3168,
    "type": "h",
    "gender": "m",
    "name": "(SET) Paul",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 5000,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03168.png"
  },
  {
    "id": 636,
    "asset": 3169,
    "type": "b",
    "gender": "m",
    "name": "(SET) Paul",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 5000,
    "category": "body",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03169.png"
  },
  {
    "id": 637,
    "asset": 3170,
    "type": "g",
    "gender": "a",
    "name": "(SET) Paul",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03170.png"
  },
  {
    "id": 638,
    "asset": 3171,
    "type": "f",
    "gender": "a",
    "name": "(SET) Paul",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 71,
      "width": 70,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03171.png"
  },
  {
    "id": 639,
    "asset": 3172,
    "type": "h",
    "gender": "m",
    "name": "(SET) Natzu",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03172.png"
  },
  {
    "id": 640,
    "asset": 3173,
    "type": "b",
    "gender": "m",
    "name": "(SET) Natzu",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03173.png"
  },
  {
    "id": 641,
    "asset": 3174,
    "type": "g",
    "gender": "a",
    "name": "(SET) Natzu",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 60,
      "width": 59,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03174.png"
  },
  {
    "id": 642,
    "asset": 3175,
    "type": "f",
    "gender": "a",
    "name": "(SET) Natzu",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 9999,
    "category": "flag",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03175.png"
  },
  {
    "id": 644,
    "asset": 3177,
    "type": "h",
    "gender": "m",
    "name": "(SET) Bleach",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03177.png"
  },
  {
    "id": 645,
    "asset": 3178,
    "type": "b",
    "gender": "m",
    "name": "(SET) Bleach",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03178.png"
  },
  {
    "id": 646,
    "asset": 3179,
    "type": "g",
    "gender": "a",
    "name": "(SET) Bleach",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9999,
    "category": "glasses",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03179.png"
  },
  {
    "id": 647,
    "asset": 3180,
    "type": "f",
    "gender": "a",
    "name": "(SET) Bleach",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "flag",
    "frame": {
      "x": 56,
      "width": 55,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03180.png"
  },
  {
    "id": 650,
    "asset": 3183,
    "type": "h",
    "gender": "m",
    "name": "(SET) Sasuke Uchica",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03183.png"
  },
  {
    "id": 651,
    "asset": 3184,
    "type": "b",
    "gender": "m",
    "name": "(SET) Sasuke Uchica",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03184.png"
  },
  {
    "id": 652,
    "asset": 3185,
    "type": "g",
    "gender": "a",
    "name": "(SET) Sasuke Uchica",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "glasses",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03185.png"
  },
  {
    "id": 653,
    "asset": 3186,
    "type": "f",
    "gender": "a",
    "name": "(SET) Sasuke Uchica",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "flag",
    "frame": {
      "x": 99,
      "width": 98,
      "height": 92
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03186.png"
  },
  {
    "id": 654,
    "asset": 3187,
    "type": "h",
    "gender": "f",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 53,
      "width": 52,
      "height": 55
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03187.png"
  },
  {
    "id": 655,
    "asset": 3188,
    "type": "b",
    "gender": "f",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03188.png"
  },
  {
    "id": 656,
    "asset": 3189,
    "type": "g",
    "gender": "a",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "glasses",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03189.png"
  },
  {
    "id": 657,
    "asset": 3190,
    "type": "f",
    "gender": "a",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 55,
      "width": 54,
      "height": 83
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03190.png"
  },
  {
    "id": 658,
    "asset": 3191,
    "type": "h",
    "gender": "m",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03191.png"
  },
  {
    "id": 659,
    "asset": 3192,
    "type": "b",
    "gender": "m",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03192.png"
  },
  {
    "id": 660,
    "asset": 3193,
    "type": "g",
    "gender": "a",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "glasses",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 63
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03193.png"
  },
  {
    "id": 661,
    "asset": 3194,
    "type": "f",
    "gender": "a",
    "name": "(SET) Shaman King",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 67,
      "width": 66,
      "height": 75
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03194.png"
  },
  {
    "id": 664,
    "asset": 3197,
    "type": "h",
    "gender": "m",
    "name": "Tsuna",
    "shop": true,
    "goldPerm": 1200000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 49,
      "height": 49
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03197.png"
  },
  {
    "id": 665,
    "asset": 3198,
    "type": "b",
    "gender": "m",
    "name": "Tsuna",
    "shop": true,
    "goldPerm": 1200000,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 44,
      "width": 43,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03198.png"
  },
  {
    "id": 666,
    "asset": 3199,
    "type": "h",
    "gender": "m",
    "name": "(SET) YuGiOh",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03199.png"
  },
  {
    "id": 667,
    "asset": 3200,
    "type": "b",
    "gender": "m",
    "name": "(SET) YuGiOh",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 0,
      "width": 27,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03200.png"
  },
  {
    "id": 668,
    "asset": 3201,
    "type": "g",
    "gender": "a",
    "name": "(SET) YuGiOh",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8000,
    "category": "glasses",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03201.png"
  },
  {
    "id": 669,
    "asset": 3202,
    "type": "f",
    "gender": "a",
    "name": "(SET) YuGiOh",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 48,
      "width": 47,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03202.png"
  },
  {
    "id": 671,
    "asset": 3204,
    "type": "h",
    "gender": "m",
    "name": "Romeo",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03204.png"
  },
  {
    "id": 672,
    "asset": 3205,
    "type": "b",
    "gender": "m",
    "name": "Romeo",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03205.png"
  },
  {
    "id": 673,
    "asset": 3206,
    "type": "b",
    "gender": "f",
    "name": "Juliet",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03206.png"
  },
  {
    "id": 674,
    "asset": 3207,
    "type": "h",
    "gender": "f",
    "name": "Juliet",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 60,
      "width": 59,
      "height": 49
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03207.png"
  },
  {
    "id": 678,
    "asset": 3211,
    "type": "h",
    "gender": "m",
    "name": "Anderson Silva",
    "shop": true,
    "goldPerm": 1600000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03211.png"
  },
  {
    "id": 679,
    "asset": 3212,
    "type": "b",
    "gender": "m",
    "name": "Anderson Silva",
    "shop": true,
    "goldPerm": 1600000,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03212.png"
  },
  {
    "id": 680,
    "asset": 3213,
    "type": "h",
    "gender": "m",
    "name": "(SET) Inazuma Eleven",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03213.png"
  },
  {
    "id": 681,
    "asset": 3214,
    "type": "b",
    "gender": "m",
    "name": "(SET) Inazuma Eleven",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03214.png"
  },
  {
    "id": 682,
    "asset": 3215,
    "type": "f",
    "gender": "a",
    "name": "(SET) Inazuma Eleven",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 10000,
    "category": "flag",
    "frame": {
      "x": 98,
      "width": 97,
      "height": 54
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03215.png"
  },
  {
    "id": 685,
    "asset": 3218,
    "type": "h",
    "gender": "m",
    "name": "Bart Simpson",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03218.png"
  },
  {
    "id": 686,
    "asset": 3219,
    "type": "b",
    "gender": "m",
    "name": "Bart Simpson",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03219.png"
  },
  {
    "id": 687,
    "asset": 3220,
    "type": "h",
    "gender": "m",
    "name": "Bob Marley",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03220.png"
  },
  {
    "id": 688,
    "asset": 3221,
    "type": "b",
    "gender": "m",
    "name": "Bob Marley",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03221.png"
  },
  {
    "id": 690,
    "asset": 3223,
    "type": "h",
    "gender": "f",
    "name": "Hinata",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03223.png"
  },
  {
    "id": 691,
    "asset": 3224,
    "type": "b",
    "gender": "f",
    "name": "Hinata",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03224.png"
  },
  {
    "id": 692,
    "asset": 3225,
    "type": "h",
    "gender": "m",
    "name": "Luan Santana",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 5000,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03225.png"
  },
  {
    "id": 693,
    "asset": 3226,
    "type": "b",
    "gender": "m",
    "name": "Luan Santana",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 5000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03226.png"
  },
  {
    "id": 695,
    "asset": 3228,
    "type": "h",
    "gender": "m",
    "name": "Racer",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03228.png"
  },
  {
    "id": 696,
    "asset": 3229,
    "type": "b",
    "gender": "m",
    "name": "Racer",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03229.png"
  },
  {
    "id": 697,
    "asset": 3230,
    "type": "h",
    "gender": "m",
    "name": "Saint Seya",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03230.png"
  },
  {
    "id": 698,
    "asset": 3231,
    "type": "b",
    "gender": "m",
    "name": "Saint Seya",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 73,
      "width": 72,
      "height": 51
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03231.png"
  },
  {
    "id": 705,
    "asset": 3238,
    "type": "h",
    "gender": "m",
    "name": "(SET) Goget",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 49,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03238.png"
  },
  {
    "id": 706,
    "asset": 3239,
    "type": "b",
    "gender": "m",
    "name": "(SET) Goget",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03239.png"
  },
  {
    "id": 707,
    "asset": 3240,
    "type": "g",
    "gender": "a",
    "name": "(SET) Goget",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 55,
      "width": 54,
      "height": 60
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03240.png"
  },
  {
    "id": 710,
    "asset": 3243,
    "type": "h",
    "gender": "f",
    "name": "Cheryl",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 30,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03243.png"
  },
  {
    "id": 711,
    "asset": 3244,
    "type": "b",
    "gender": "f",
    "name": "Cheryl",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03244.png"
  },
  {
    "id": 712,
    "asset": 3245,
    "type": "h",
    "gender": "m",
    "name": "Hero",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "head",
    "frame": {
      "x": 57,
      "width": 61,
      "height": 60
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03245.png"
  },
  {
    "id": 713,
    "asset": 3246,
    "type": "b",
    "gender": "m",
    "name": "Hero",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03246.png"
  },
  {
    "id": 714,
    "asset": 3247,
    "type": "g",
    "gender": "a",
    "name": "Hero",
    "shop": true,
    "goldPerm": 900000,
    "cashPerm": 9000,
    "category": "glasses",
    "frame": {
      "x": 62,
      "width": 61,
      "height": 68
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03247.png"
  },
  {
    "id": 715,
    "asset": 3248,
    "type": "f",
    "gender": "a",
    "name": "Hero",
    "shop": true,
    "goldPerm": 1200000,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 93
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03248.png"
  },
  {
    "id": 716,
    "asset": 3249,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Misty",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03249.png"
  },
  {
    "id": 717,
    "asset": 3250,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Misty",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03250.png"
  },
  {
    "id": 718,
    "asset": 3251,
    "type": "f",
    "gender": "a",
    "name": "(RARE) Togepi",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 49,
      "width": 47,
      "height": 55
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03251.png"
  },
  {
    "id": 719,
    "asset": 3252,
    "type": "h",
    "gender": "m",
    "name": "(SET) PSY",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03252.png"
  },
  {
    "id": 720,
    "asset": 3253,
    "type": "b",
    "gender": "m",
    "name": "(SET) PSY",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03253.png"
  },
  {
    "id": 721,
    "asset": 3254,
    "type": "g",
    "gender": "a",
    "name": "(SET) PSY",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 17,
      "width": 19,
      "height": 8
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03254.png"
  },
  {
    "id": 722,
    "asset": 3255,
    "type": "f",
    "gender": "a",
    "name": "(SET) PSY",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03255.png"
  },
  {
    "id": 724,
    "asset": 3257,
    "type": "h",
    "gender": "m",
    "name": "(SET) Black Warrior",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03257.png"
  },
  {
    "id": 725,
    "asset": 3258,
    "type": "b",
    "gender": "m",
    "name": "(SET) Black Warrior",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03258.png"
  },
  {
    "id": 726,
    "asset": 3259,
    "type": "g",
    "gender": "a",
    "name": "(SET) Black Warrior",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 10000,
    "category": "glasses",
    "frame": {
      "x": 105,
      "width": 104,
      "height": 55
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03259.png"
  },
  {
    "id": 727,
    "asset": 3260,
    "type": "f",
    "gender": "a",
    "name": "(SET) Black Warrior",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 10000,
    "category": "flag",
    "frame": {
      "x": 57,
      "width": 56,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03260.png"
  },
  {
    "id": 729,
    "asset": 3262,
    "type": "h",
    "gender": "f",
    "name": "(RARE) Invisible",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03262.png"
  },
  {
    "id": 730,
    "asset": 3263,
    "type": "b",
    "gender": "f",
    "name": "(RARE) Invisible",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 0,
      "width": 43,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03263.png"
  },
  {
    "id": 731,
    "asset": 3264,
    "type": "b",
    "gender": "a",
    "name": "Angel",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ab03264.png"
  },
  {
    "id": 732,
    "asset": 3265,
    "type": "h",
    "gender": "a",
    "name": "Angel",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9500,
    "category": "head",
    "frame": {
      "x": 28,
      "width": 32,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ah03265.png"
  },
  {
    "id": 733,
    "asset": 3266,
    "type": "h",
    "gender": "m",
    "name": "Yoshiken",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 62,
      "width": 54,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03266.png"
  },
  {
    "id": 734,
    "asset": 3267,
    "type": "b",
    "gender": "m",
    "name": "Yoshiken",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03267.png"
  },
  {
    "id": 735,
    "asset": 3268,
    "type": "h",
    "gender": "m",
    "name": "DJ Rapper",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 38,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03268.png"
  },
  {
    "id": 736,
    "asset": 3269,
    "type": "b",
    "gender": "m",
    "name": "DJ Rapper",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03269.png"
  },
  {
    "id": 737,
    "asset": 3270,
    "type": "h",
    "gender": "m",
    "name": "Turtle Hat",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03270.png"
  },
  {
    "id": 738,
    "asset": 3271,
    "type": "b",
    "gender": "m",
    "name": "Turtle Body",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03271.png"
  },
  {
    "id": 739,
    "asset": 3272,
    "type": "b",
    "gender": "m",
    "name": "Deamonic Body",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 67,
      "width": 63,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03272.png"
  },
  {
    "id": 740,
    "asset": 3273,
    "type": "h",
    "gender": "m",
    "name": "Deamonic Hat",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "head",
    "frame": {
      "x": 49,
      "width": 33,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03273.png"
  },
  {
    "id": 741,
    "asset": 3274,
    "type": "h",
    "gender": "m",
    "name": "Bone Man",
    "shop": true,
    "goldPerm": 340000,
    "cashPerm": 6800,
    "category": "head",
    "frame": {
      "x": 21,
      "width": 20,
      "height": 20
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03274.png"
  },
  {
    "id": 742,
    "asset": 3275,
    "type": "b",
    "gender": "m",
    "name": "Bone Man",
    "shop": true,
    "goldPerm": 355000,
    "cashPerm": 7100,
    "category": "body",
    "frame": {
      "x": 31,
      "width": 30,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03275.png"
  },
  {
    "id": 743,
    "asset": 3276,
    "type": "h",
    "gender": "m",
    "name": "Eros",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 28,
      "width": 25,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03276.png"
  },
  {
    "id": 744,
    "asset": 3277,
    "type": "b",
    "gender": "m",
    "name": "Eros",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 66,
      "width": 65,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03277.png"
  },
  {
    "id": 745,
    "asset": 3278,
    "type": "b",
    "gender": "m",
    "name": "Thor's Wealth",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 64,
      "width": 63,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03278.png"
  },
  {
    "id": 746,
    "asset": 3279,
    "type": "h",
    "gender": "m",
    "name": "Thor's Wealth",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 40,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03279.png"
  },
  {
    "id": 747,
    "asset": 3280,
    "type": "h",
    "gender": "m",
    "name": "Hiphop Flamer",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 40,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03280.png"
  },
  {
    "id": 748,
    "asset": 3281,
    "type": "b",
    "gender": "m",
    "name": "Hiphop Flamer Body",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03281.png"
  },
  {
    "id": 749,
    "asset": 3282,
    "type": "h",
    "gender": "m",
    "name": "Nyx Abyss",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 30,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03282.png"
  },
  {
    "id": 750,
    "asset": 3283,
    "type": "b",
    "gender": "m",
    "name": "Nyx Abyss",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03283.png"
  },
  {
    "id": 751,
    "asset": 3284,
    "type": "h",
    "gender": "m",
    "name": "Cannon",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03284.png"
  },
  {
    "id": 752,
    "asset": 3285,
    "type": "b",
    "gender": "m",
    "name": "Cannon",
    "shop": true,
    "goldPerm": 340000,
    "cashPerm": 6800,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03285.png"
  },
  {
    "id": 753,
    "asset": 3286,
    "type": "b",
    "gender": "m",
    "name": "Army Private Body",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03286.png"
  },
  {
    "id": 754,
    "asset": 3287,
    "type": "h",
    "gender": "m",
    "name": "Army Private Hat",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 39,
      "width": 37,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03287.png"
  },
  {
    "id": 757,
    "asset": 3290,
    "type": "h",
    "gender": "m",
    "name": "African Boy",
    "shop": true,
    "goldPerm": 1125000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 48,
      "width": 46,
      "height": 52
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03290.png"
  },
  {
    "id": 758,
    "asset": 3291,
    "type": "b",
    "gender": "m",
    "name": "African Boy",
    "shop": true,
    "goldPerm": 940000,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03291.png"
  },
  {
    "id": 759,
    "asset": 3292,
    "type": "h",
    "gender": "m",
    "name": "Celtic Warrior",
    "shop": true,
    "goldPerm": 750000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 26,
      "width": 29,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03292.png"
  },
  {
    "id": 760,
    "asset": 3293,
    "type": "b",
    "gender": "m",
    "name": "Celtic Warrior",
    "shop": true,
    "goldPerm": 450000,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03293.png"
  },
  {
    "id": 761,
    "asset": 3294,
    "type": "f",
    "gender": "a",
    "name": "Ola Ke Ase",
    "shop": true,
    "goldPerm": 2000000,
    "cashPerm": 20000,
    "category": "flag",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 58
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03294.png"
  },
  {
    "id": 762,
    "asset": 3295,
    "type": "h",
    "gender": "m",
    "name": "Gaucho Hat",
    "shop": true,
    "goldPerm": 100000,
    "cashPerm": 4000,
    "category": "head",
    "frame": {
      "x": 60,
      "width": 59,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03295.png"
  },
  {
    "id": 763,
    "asset": 3296,
    "type": "b",
    "gender": "m",
    "name": "Gaucho Body",
    "shop": true,
    "goldPerm": 100000,
    "cashPerm": 4000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03296.png"
  },
  {
    "id": 764,
    "asset": 3297,
    "type": "f",
    "gender": "a",
    "name": "Dragon Glass",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 77,
      "width": 75,
      "height": 98
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03297.png"
  },
  {
    "id": 765,
    "asset": 3298,
    "type": "f",
    "gender": "a",
    "name": "Dragon Thunder",
    "shop": true,
    "goldPerm": 190000,
    "cashPerm": 3800,
    "category": "flag",
    "frame": {
      "x": 117,
      "width": 75,
      "height": 62
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03298.png"
  },
  {
    "id": 766,
    "asset": 3299,
    "type": "b",
    "gender": "m",
    "name": "Roman Executioner",
    "shop": true,
    "goldPerm": 450000,
    "cashPerm": 9000,
    "category": "body",
    "frame": {
      "x": 56,
      "width": 56,
      "height": 60
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03299.png"
  },
  {
    "id": 767,
    "asset": 3300,
    "type": "h",
    "gender": "m",
    "name": "Roman Executioner",
    "shop": true,
    "goldPerm": 490000,
    "cashPerm": 9800,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 33,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03300.png"
  },
  {
    "id": 768,
    "asset": 3301,
    "type": "b",
    "gender": "m",
    "name": "Mutant",
    "shop": true,
    "goldPerm": 190000,
    "cashPerm": 3800,
    "category": "body",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03301.png"
  },
  {
    "id": 769,
    "asset": 3302,
    "type": "h",
    "gender": "m",
    "name": "Mutant",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 28,
      "width": 23,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03302.png"
  },
  {
    "id": 770,
    "asset": 3303,
    "type": "h",
    "gender": "m",
    "name": "Toilet Hat",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 6000,
    "category": "head",
    "frame": {
      "x": 49,
      "width": 48,
      "height": 49
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03303.png"
  },
  {
    "id": 771,
    "asset": 3304,
    "type": "b",
    "gender": "m",
    "name": "Toilet Body",
    "shop": true,
    "goldPerm": 340000,
    "cashPerm": 6800,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03304.png"
  },
  {
    "id": 772,
    "asset": 3305,
    "type": "h",
    "gender": "a",
    "name": "Team Force",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ah03305.png"
  },
  {
    "id": 773,
    "asset": 3306,
    "type": "b",
    "gender": "a",
    "name": "Team Force",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ab03306.png"
  },
  {
    "id": 774,
    "asset": 3307,
    "type": "g",
    "gender": "a",
    "name": "Dragon Sword",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 10,
      "width": 9,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03307.png"
  },
  {
    "id": 775,
    "asset": 3308,
    "type": "f",
    "gender": "a",
    "name": "Horse Shadow",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 81,
      "width": 81,
      "height": 75
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03308.png"
  },
  {
    "id": 776,
    "asset": 3309,
    "type": "f",
    "gender": "a",
    "name": "Inner Strength",
    "shop": true,
    "goldPerm": 265000,
    "cashPerm": 5300,
    "category": "flag",
    "frame": {
      "x": 52,
      "width": 51,
      "height": 65
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03309.png"
  },
  {
    "id": 777,
    "asset": 3310,
    "type": "f",
    "gender": "a",
    "name": "Butterfly",
    "shop": true,
    "goldPerm": 115000,
    "cashPerm": 2300,
    "category": "flag",
    "frame": {
      "x": 31,
      "width": 29,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03310.png"
  },
  {
    "id": 778,
    "asset": 3311,
    "type": "g",
    "gender": "a",
    "name": "Sword Warrior",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 39,
      "width": 27,
      "height": 64
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03311.png"
  },
  {
    "id": 781,
    "asset": 3314,
    "type": "h",
    "gender": "f",
    "name": "Deamonic Hat",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 39,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03314.png"
  },
  {
    "id": 782,
    "asset": 3315,
    "type": "b",
    "gender": "f",
    "name": "Deamonic Body",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 68,
      "width": 64,
      "height": 52
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03315.png"
  },
  {
    "id": 783,
    "asset": 3316,
    "type": "h",
    "gender": "f",
    "name": "Roman Executioner",
    "shop": true,
    "goldPerm": 490000,
    "cashPerm": 9800,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 33,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03316.png"
  },
  {
    "id": 784,
    "asset": 3317,
    "type": "b",
    "gender": "f",
    "name": "Roman Executioner",
    "shop": true,
    "goldPerm": 490000,
    "cashPerm": 9800,
    "category": "body",
    "frame": {
      "x": 56,
      "width": 56,
      "height": 60
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03317.png"
  },
  {
    "id": 785,
    "asset": 3318,
    "type": "b",
    "gender": "a",
    "name": "Space Adventurer",
    "shop": true,
    "goldPerm": 3000000,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ab03318.png"
  },
  {
    "id": 786,
    "asset": 3319,
    "type": "h",
    "gender": "a",
    "name": "Space Adventurer",
    "shop": true,
    "goldPerm": 3000000,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 31,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ah03319.png"
  },
  {
    "id": 787,
    "asset": 3320,
    "type": "h",
    "gender": "f",
    "name": "Tonkserverus",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 38,
      "width": 37,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03320.png"
  },
  {
    "id": 788,
    "asset": 3321,
    "type": "b",
    "gender": "f",
    "name": "Tonkserverus",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 64,
      "width": 63,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03321.png"
  },
  {
    "id": 789,
    "asset": 3322,
    "type": "b",
    "gender": "f",
    "name": "Nyx Beth",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 46,
      "width": 45,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03322.png"
  },
  {
    "id": 790,
    "asset": 3323,
    "type": "h",
    "gender": "f",
    "name": "Nyx Beth",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 44,
      "width": 42,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03323.png"
  },
  {
    "id": 791,
    "asset": 3324,
    "type": "g",
    "gender": "a",
    "name": "Stressed Z",
    "shop": true,
    "goldPerm": 565000,
    "cashPerm": 11300,
    "category": "glasses",
    "frame": {
      "x": 22,
      "width": 23,
      "height": 15
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03324.png"
  },
  {
    "id": 792,
    "asset": 3325,
    "type": "b",
    "gender": "m",
    "name": "Cow Boy",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03325.png"
  },
  {
    "id": 793,
    "asset": 3326,
    "type": "h",
    "gender": "m",
    "name": "Cow Boy",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03326.png"
  },
  {
    "id": 794,
    "asset": 3327,
    "type": "h",
    "gender": "m",
    "name": "Demon Boy",
    "shop": true,
    "goldPerm": 505000,
    "cashPerm": 10100,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 25,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03327.png"
  },
  {
    "id": 795,
    "asset": 3328,
    "type": "b",
    "gender": "m",
    "name": "Demon Boy",
    "shop": true,
    "goldPerm": 470000,
    "cashPerm": 9400,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03328.png"
  },
  {
    "id": 796,
    "asset": 3329,
    "type": "f",
    "gender": "a",
    "name": "Cow Flag",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "flag",
    "frame": {
      "x": 52,
      "width": 51,
      "height": 51
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03329.png"
  },
  {
    "id": 797,
    "asset": 3330,
    "type": "h",
    "gender": "m",
    "name": "Afro 80",
    "shop": true,
    "goldPerm": 150000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 32,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03330.png"
  },
  {
    "id": 798,
    "asset": 3331,
    "type": "b",
    "gender": "m",
    "name": "Afro 80",
    "shop": true,
    "goldPerm": 165000,
    "cashPerm": 3300,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03331.png"
  },
  {
    "id": 799,
    "asset": 3332,
    "type": "b",
    "gender": "m",
    "name": "DragonPower",
    "shop": true,
    "goldPerm": 340000,
    "cashPerm": 6800,
    "category": "body",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03332.png"
  },
  {
    "id": 800,
    "asset": 3333,
    "type": "h",
    "gender": "m",
    "name": "DragonPower",
    "shop": true,
    "goldPerm": 320000,
    "cashPerm": 6400,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 36,
      "height": 52
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03333.png"
  },
  {
    "id": 801,
    "asset": 3334,
    "type": "g",
    "gender": "a",
    "name": "Guitar",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "glasses",
    "frame": {
      "x": 50,
      "width": 62,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03334.png"
  },
  {
    "id": 802,
    "asset": 3335,
    "type": "g",
    "gender": "a",
    "name": "Sword Laser",
    "shop": true,
    "goldPerm": 225000,
    "cashPerm": 4500,
    "category": "glasses",
    "frame": {
      "x": 28,
      "width": 24,
      "height": 54
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03335.png"
  },
  {
    "id": 803,
    "asset": 3336,
    "type": "g",
    "gender": "a",
    "name": "Nebula",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 8300,
    "category": "glasses",
    "frame": {
      "x": 54,
      "width": 53,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03336.png"
  },
  {
    "id": 804,
    "asset": 3337,
    "type": "b",
    "gender": "f",
    "name": "Cow Woman",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03337.png"
  },
  {
    "id": 805,
    "asset": 3338,
    "type": "h",
    "gender": "f",
    "name": "Cow Woman",
    "shop": true,
    "goldPerm": 375000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 28,
      "width": 28,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03338.png"
  },
  {
    "id": 806,
    "asset": 3339,
    "type": "h",
    "gender": "f",
    "name": "PinkPower",
    "shop": true,
    "goldPerm": 340000,
    "cashPerm": 6800,
    "category": "head",
    "frame": {
      "x": 30,
      "width": 36,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03339.png"
  },
  {
    "id": 807,
    "asset": 3340,
    "type": "b",
    "gender": "f",
    "name": "PinkPower",
    "shop": true,
    "goldPerm": 320000,
    "cashPerm": 6400,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 25
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03340.png"
  },
  {
    "id": 808,
    "asset": 3341,
    "type": "g",
    "gender": "a",
    "name": "Sun Cute",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 6000,
    "category": "glasses",
    "frame": {
      "x": 65,
      "width": 64,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03341.png"
  },
  {
    "id": 809,
    "asset": 3342,
    "type": "g",
    "gender": "a",
    "name": "Mega Power",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 57,
      "width": 56,
      "height": 49
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03342.png"
  },
  {
    "id": 810,
    "asset": 3343,
    "type": "f",
    "gender": "a",
    "name": "Chocobo",
    "shop": true,
    "goldPerm": 2000000,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 40,
      "width": 38,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03343.png"
  },
  {
    "id": 811,
    "asset": 3344,
    "type": "f",
    "gender": "a",
    "name": "Moon Red",
    "shop": true,
    "goldPerm": 600000,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03344.png"
  },
  {
    "id": 812,
    "asset": 3345,
    "type": "g",
    "gender": "a",
    "name": "GM Sign",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 90,
      "width": 89,
      "height": 109
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03345.png"
  },
  {
    "id": 813,
    "asset": 3346,
    "type": "f",
    "gender": "a",
    "name": "Teddy Flag",
    "shop": true,
    "goldPerm": 200000,
    "cashPerm": 4100,
    "category": "flag",
    "frame": {
      "x": 25,
      "width": 24,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03346.png"
  },
  {
    "id": 815,
    "asset": 3348,
    "type": "g",
    "gender": "a",
    "name": "Fire Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 61,
      "width": 76,
      "height": 85
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03348.png"
  },
  {
    "id": 816,
    "asset": 3349,
    "type": "h",
    "gender": "f",
    "name": "Lady Green",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03349.png"
  },
  {
    "id": 817,
    "asset": 3350,
    "type": "b",
    "gender": "f",
    "name": "Lady Green",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03350.png"
  },
  {
    "id": 818,
    "asset": 3351,
    "type": "h",
    "gender": "m",
    "name": "(SET) Capitan America",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 11000,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03351.png"
  },
  {
    "id": 819,
    "asset": 3352,
    "type": "b",
    "gender": "m",
    "name": "(SET) Capitan America",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03352.png"
  },
  {
    "id": 820,
    "asset": 3353,
    "type": "g",
    "gender": "a",
    "name": "(SET) Capitan America",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "glasses",
    "frame": {
      "x": 50,
      "width": 49,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03353.png"
  },
  {
    "id": 822,
    "asset": 3355,
    "type": "h",
    "gender": "m",
    "name": "(SET) Vegeta",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03355.png"
  },
  {
    "id": 823,
    "asset": 3356,
    "type": "b",
    "gender": "m",
    "name": "(SET) Vegeta",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "body",
    "frame": {
      "x": 0,
      "width": 28,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03356.png"
  },
  {
    "id": 824,
    "asset": 3357,
    "type": "g",
    "gender": "a",
    "name": "(SET) Vegeta",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "glasses",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 11
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03357.png"
  },
  {
    "id": 825,
    "asset": 3358,
    "type": "f",
    "gender": "a",
    "name": "(SET) Vegeta",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 80,
      "width": 79,
      "height": 55
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03358.png"
  },
  {
    "id": 828,
    "asset": 3361,
    "type": "h",
    "gender": "f",
    "name": "(SET) Lillymon",
    "shop": true,
    "goldPerm": 200000,
    "cashPerm": 2000,
    "category": "head",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03361.png"
  },
  {
    "id": 829,
    "asset": 3362,
    "type": "b",
    "gender": "f",
    "name": "(SET) Lillymon",
    "shop": true,
    "goldPerm": 200000,
    "cashPerm": 2000,
    "category": "body",
    "frame": {
      "x": 0,
      "width": 43,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03362.png"
  },
  {
    "id": 830,
    "asset": 3363,
    "type": "g",
    "gender": "a",
    "name": "(SET) Lillymon",
    "shop": true,
    "goldPerm": 200000,
    "cashPerm": 2000,
    "category": "glasses",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03363.png"
  },
  {
    "id": 831,
    "asset": 3364,
    "type": "f",
    "gender": "a",
    "name": "(SET) Lillymon",
    "shop": true,
    "goldPerm": 200000,
    "cashPerm": 2000,
    "category": "flag",
    "frame": {
      "x": 44,
      "width": 43,
      "height": 55
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03364.png"
  },
  {
    "id": 832,
    "asset": 3365,
    "type": "h",
    "gender": "m",
    "name": "Holk",
    "shop": true,
    "goldPerm": 2000000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03365.png"
  },
  {
    "id": 833,
    "asset": 3366,
    "type": "b",
    "gender": "m",
    "name": "Holk",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03366.png"
  },
  {
    "id": 834,
    "asset": 3367,
    "type": "h",
    "gender": "f",
    "name": "Sexy Bulma",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03367.png"
  },
  {
    "id": 835,
    "asset": 3368,
    "type": "b",
    "gender": "f",
    "name": "Sexy Bulma",
    "shop": true,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 0,
      "width": 40,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03368.png"
  },
  {
    "id": 836,
    "asset": 3369,
    "type": "h",
    "gender": "m",
    "name": "(SET) Thor",
    "shop": true,
    "goldPerm": 1800000,
    "cashPerm": 9000,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03369.png"
  },
  {
    "id": 837,
    "asset": 3370,
    "type": "b",
    "gender": "m",
    "name": "(SET) Thor",
    "shop": true,
    "goldPerm": 1800000,
    "cashPerm": 9000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03370.png"
  },
  {
    "id": 838,
    "asset": 3371,
    "type": "g",
    "gender": "a",
    "name": "(SET) Thor",
    "shop": true,
    "goldPerm": 1800000,
    "cashPerm": 9000,
    "category": "glasses",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03371.png"
  },
  {
    "id": 839,
    "asset": 3372,
    "type": "f",
    "gender": "a",
    "name": "(SET) Thor",
    "shop": true,
    "goldPerm": 1800000,
    "cashPerm": 9000,
    "category": "flag",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 137
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03372.png"
  },
  {
    "id": 840,
    "asset": 3373,
    "type": "g",
    "gender": "m",
    "name": "(SET) SUPER AVATAR",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 68,
      "width": 67,
      "height": 78
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg03373.png"
  },
  {
    "id": 841,
    "asset": 3374,
    "type": "b",
    "gender": "m",
    "name": "(SET) SUPER AVATAR",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 67,
      "width": 65,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03374.png"
  },
  {
    "id": 842,
    "asset": 3375,
    "type": "h",
    "gender": "m",
    "name": "(SET) SUPER AVATAR",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 33,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03375.png"
  },
  {
    "id": 843,
    "asset": 3376,
    "type": "g",
    "gender": "f",
    "name": "(SET) SUPER AVATAR",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 59,
      "width": 58,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg03376.png"
  },
  {
    "id": 844,
    "asset": 3377,
    "type": "b",
    "gender": "f",
    "name": "(SET) SUPER AVATAR",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 66,
      "width": 65,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03377.png"
  },
  {
    "id": 845,
    "asset": 3378,
    "type": "h",
    "gender": "f",
    "name": "(SET) SUPER AVATAR",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 64,
      "width": 63,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03378.png"
  },
  {
    "id": 846,
    "asset": 3379,
    "type": "h",
    "gender": "m",
    "name": "Iron Man",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03379.png"
  },
  {
    "id": 847,
    "asset": 3380,
    "type": "b",
    "gender": "m",
    "name": "Iron Man",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03380.png"
  },
  {
    "id": 848,
    "asset": 3381,
    "type": "g",
    "gender": "a",
    "name": "Iron Man",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "glasses",
    "frame": {
      "x": 40,
      "width": 49,
      "height": 72
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03381.png"
  },
  {
    "id": 849,
    "asset": 3382,
    "type": "h",
    "gender": "f",
    "name": "Red Girl Fantasy",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 49,
      "height": 59
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03382.png"
  },
  {
    "id": 850,
    "asset": 3383,
    "type": "b",
    "gender": "f",
    "name": "Red Girl Fantasy",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "body",
    "frame": {
      "x": 46,
      "width": 45,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03383.png"
  },
  {
    "id": 853,
    "asset": 3386,
    "type": "g",
    "gender": "a",
    "name": "Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "glasses",
    "frame": {
      "x": 149,
      "width": 148,
      "height": 101
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03386.png"
  },
  {
    "id": 854,
    "asset": 3387,
    "type": "h",
    "gender": "m",
    "name": "Emo",
    "shop": true,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03387.png"
  },
  {
    "id": 855,
    "asset": 3388,
    "type": "b",
    "gender": "m",
    "name": "Emo",
    "shop": true,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03388.png"
  },
  {
    "id": 856,
    "asset": 3389,
    "type": "h",
    "gender": "f",
    "name": "Emo",
    "shop": true,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03389.png"
  },
  {
    "id": 857,
    "asset": 3390,
    "type": "b",
    "gender": "f",
    "name": "Emo",
    "shop": true,
    "goldPerm": 750000,
    "cashPerm": 7500,
    "category": "body",
    "frame": {
      "x": 39,
      "width": 38,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03390.png"
  },
  {
    "id": 858,
    "asset": 3391,
    "type": "h",
    "gender": "m",
    "name": "Nyx Marth",
    "shop": true,
    "goldPerm": 2000000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 45
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03391.png"
  },
  {
    "id": 859,
    "asset": 3392,
    "type": "b",
    "gender": "m",
    "name": "Nyx Marth",
    "shop": true,
    "goldPerm": 2000000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 56,
      "width": 55,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03392.png"
  },
  {
    "id": 860,
    "asset": 3393,
    "type": "g",
    "gender": "a",
    "name": "Blue Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "glasses",
    "frame": {
      "x": 77,
      "width": 76,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03393.png"
  },
  {
    "id": 861,
    "asset": 3394,
    "type": "g",
    "gender": "a",
    "name": "Red Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 9500,
    "category": "glasses",
    "frame": {
      "x": 77,
      "width": 76,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03394.png"
  },
  {
    "id": 862,
    "asset": 3395,
    "type": "g",
    "gender": "a",
    "name": "Green Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 77,
      "width": 76,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03395.png"
  },
  {
    "id": 863,
    "asset": 3396,
    "type": "g",
    "gender": "m",
    "name": "Gold Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 77,
      "width": 76,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mg03396.png"
  },
  {
    "id": 864,
    "asset": 3397,
    "type": "g",
    "gender": "f",
    "name": "Fuchsia Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 77,
      "width": 76,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fg03397.png"
  },
  {
    "id": 865,
    "asset": 3398,
    "type": "g",
    "gender": "a",
    "name": "Black Dragon",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 16000,
    "category": "glasses",
    "frame": {
      "x": 77,
      "width": 76,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03398.png"
  },
  {
    "id": 866,
    "asset": 3399,
    "type": "f",
    "gender": "a",
    "name": "(SET) SUPER AVATAR",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 64,
      "width": 84,
      "height": 93
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03399.png"
  },
  {
    "id": 867,
    "asset": 3400,
    "type": "b",
    "gender": "m",
    "name": "(Set) Golden Warrior",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 74,
      "width": 73,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03400.png"
  },
  {
    "id": 868,
    "asset": 3401,
    "type": "h",
    "gender": "m",
    "name": "(Set) Golden Warrior",
    "shop": true,
    "goldPerm": 5000000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 31,
      "height": 37
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03401.png"
  },
  {
    "id": 869,
    "asset": 3402,
    "type": "f",
    "gender": "a",
    "name": "Flag Tournament",
    "shop": true,
    "goldPerm": 350000,
    "cashPerm": 7000,
    "category": "flag",
    "frame": {
      "x": 80,
      "width": 79,
      "height": 67
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03402.png"
  },
  {
    "id": 870,
    "asset": 3403,
    "type": "h",
    "gender": "f",
    "name": "(Set) Toujo",
    "shop": true,
    "goldPerm": 5000000,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03403.png"
  },
  {
    "id": 871,
    "asset": 3404,
    "type": "b",
    "gender": "f",
    "name": "(Set) Toujo",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 58,
      "width": 56,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03404.png"
  },
  {
    "id": 872,
    "asset": 3405,
    "type": "f",
    "gender": "a",
    "name": "(RARE) Tournament Gold",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 111,
      "width": 110,
      "height": 77
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03405.png"
  },
  {
    "id": 873,
    "asset": 3406,
    "type": "f",
    "gender": "a",
    "name": "(RARE) Tournament Silver",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 111,
      "width": 110,
      "height": 98
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03406.png"
  },
  {
    "id": 874,
    "asset": 3407,
    "type": "f",
    "gender": "a",
    "name": "(RARE) Tournament Bronze",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 111,
      "width": 110,
      "height": 98
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03407.png"
  },
  {
    "id": 876,
    "asset": 3409,
    "type": "h",
    "gender": "m",
    "name": "Astronaut",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03409.png"
  },
  {
    "id": 877,
    "asset": 3410,
    "type": "h",
    "gender": "f",
    "name": "Astronaut",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 35,
      "width": 34,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03410.png"
  },
  {
    "id": 878,
    "asset": 3411,
    "type": "b",
    "gender": "a",
    "name": "Astronaut",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 33,
      "width": 32,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ab03411.png"
  },
  {
    "id": 879,
    "asset": 3412,
    "type": "g",
    "gender": "a",
    "name": "Astronaut",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 90,
      "width": 89,
      "height": 90
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03412.png"
  },
  {
    "id": 880,
    "asset": 3413,
    "type": "f",
    "gender": "a",
    "name": "Astronaut",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 42
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03413.png"
  },
  {
    "id": 881,
    "asset": 3414,
    "type": "f",
    "gender": "a",
    "name": "Astronaut",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 42
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03414.png"
  },
  {
    "id": 882,
    "asset": 3415,
    "type": "h",
    "gender": "m",
    "name": "Designer",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03415.png"
  },
  {
    "id": 883,
    "asset": 3416,
    "type": "b",
    "gender": "m",
    "name": "Designer",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 42,
      "width": 41,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03416.png"
  },
  {
    "id": 884,
    "asset": 3417,
    "type": "f",
    "gender": "a",
    "name": "Designer",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 65,
      "width": 64,
      "height": 70
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03417.png"
  },
  {
    "id": 888,
    "asset": 3421,
    "type": "h",
    "gender": "m",
    "name": "(SET) MetaBee",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 10000,
    "category": "head",
    "frame": {
      "x": 50,
      "width": 49,
      "height": 46
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03421.png"
  },
  {
    "id": 889,
    "asset": 3422,
    "type": "b",
    "gender": "m",
    "name": "(SET) MetaBee",
    "shop": true,
    "goldPerm": 1000000,
    "cashPerm": 10000,
    "category": "body",
    "frame": {
      "x": 44,
      "width": 43,
      "height": 47
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03422.png"
  },
  {
    "id": 890,
    "asset": 3423,
    "type": "g",
    "gender": "a",
    "name": "(SET) MetaBee",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "glasses",
    "frame": {
      "x": 65,
      "width": 64,
      "height": 81
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03423.png"
  },
  {
    "id": 891,
    "asset": 3424,
    "type": "f",
    "gender": "a",
    "name": "(SET) MetaBee",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 10000,
    "category": "flag",
    "frame": {
      "x": 85,
      "width": 84,
      "height": 80
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03424.png"
  },
  {
    "id": 896,
    "asset": 3426,
    "type": "h",
    "gender": "m",
    "name": "Goku SSJ2",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 48
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03426.png"
  },
  {
    "id": 897,
    "asset": 3427,
    "type": "b",
    "gender": "m",
    "name": "Goku SSJ2",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03427.png"
  },
  {
    "id": 898,
    "asset": 3428,
    "type": "h",
    "gender": "m",
    "name": "Vegeta SSJ2",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 49
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03428.png"
  },
  {
    "id": 899,
    "asset": 3429,
    "type": "b",
    "gender": "m",
    "name": "Vegeta SSJ2",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 26,
      "width": 25,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03429.png"
  },
  {
    "id": 900,
    "asset": 2430,
    "type": "g",
    "gender": "a",
    "name": "Kit SSJ2",
    "shop": true,
    "goldPerm": 900000,
    "cashPerm": 9000,
    "category": "glasses",
    "frame": {
      "x": 80,
      "width": 79,
      "height": 94
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag02430.png"
  },
  {
    "id": 901,
    "asset": 2431,
    "type": "f",
    "gender": "a",
    "name": "Kit SSJ2",
    "shop": true,
    "goldPerm": 1800000,
    "cashPerm": 9000,
    "category": "flag",
    "frame": {
      "x": 80,
      "width": 79,
      "height": 94
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af02431.png"
  },
  {
    "id": 902,
    "asset": 3432,
    "type": "h",
    "gender": "f",
    "name": "Milk",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 42
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03432.png"
  },
  {
    "id": 903,
    "asset": 3433,
    "type": "b",
    "gender": "f",
    "name": "Milk",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 28,
      "width": 27,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03433.png"
  },
  {
    "id": 904,
    "asset": 3434,
    "type": "h",
    "gender": "f",
    "name": "Bulma",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 32,
      "width": 31,
      "height": 35
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03434.png"
  },
  {
    "id": 905,
    "asset": 3435,
    "type": "b",
    "gender": "f",
    "name": "Bulma",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 24,
      "width": 23,
      "height": 29
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03435.png"
  },
  {
    "id": 906,
    "asset": 3436,
    "type": "h",
    "gender": "m",
    "name": "Sonic",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 63,
      "width": 62,
      "height": 59
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03436.png"
  },
  {
    "id": 907,
    "asset": 3437,
    "type": "b",
    "gender": "m",
    "name": "Sonic",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03437.png"
  },
  {
    "id": 908,
    "asset": 3438,
    "type": "h",
    "gender": "f",
    "name": "Amy Rose",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 54,
      "width": 53,
      "height": 53
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03438.png"
  },
  {
    "id": 909,
    "asset": 3439,
    "type": "b",
    "gender": "f",
    "name": "Amy Rose",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03439.png"
  },
  {
    "id": 911,
    "asset": 3441,
    "type": "h",
    "gender": "m",
    "name": "(SET) Chapulin‏",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "head",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03441.png"
  },
  {
    "id": 912,
    "asset": 3442,
    "type": "b",
    "gender": "m",
    "name": "(SET) Chapulin‏",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "body",
    "frame": {
      "x": 34,
      "width": 33,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03442.png"
  },
  {
    "id": 913,
    "asset": 3443,
    "type": "g",
    "gender": "a",
    "name": "(SET) Chapulin‏",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "glasses",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03443.png"
  },
  {
    "id": 914,
    "asset": 3444,
    "type": "f",
    "gender": "a",
    "name": "(SET) Chapulin‏",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 12000,
    "category": "flag",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 41
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03444.png"
  },
  {
    "id": 916,
    "asset": 3446,
    "type": "h",
    "gender": "f",
    "name": "Viuda Negra",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03446.png"
  },
  {
    "id": 917,
    "asset": 3447,
    "type": "b",
    "gender": "f",
    "name": "Viuda Negra",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 0,
      "width": 40,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03447.png"
  },
  {
    "id": 918,
    "asset": 3448,
    "type": "f",
    "gender": "a",
    "name": "Viuda Negra",
    "shop": true,
    "goldPerm": 700000,
    "cashPerm": 7000,
    "category": "flag",
    "frame": {
      "x": 100,
      "width": 99,
      "height": 80
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03448.png"
  },
  {
    "id": 923,
    "asset": 3453,
    "type": "h",
    "gender": "a",
    "name": "Delerium",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "head",
    "frame": {
      "x": 63,
      "width": 52,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ah03453.png"
  },
  {
    "id": 924,
    "asset": 3454,
    "type": "b",
    "gender": "a",
    "name": "Delerium",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 49,
      "width": 47,
      "height": 44
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ab03454.png"
  },
  {
    "id": 925,
    "asset": 3455,
    "type": "f",
    "gender": "a",
    "name": "Aemeth",
    "shop": true,
    "goldPerm": 1500000,
    "cashPerm": 15000,
    "category": "flag",
    "frame": {
      "x": 83,
      "width": 82,
      "height": 83
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03455.png"
  },
  {
    "id": 926,
    "asset": 3456,
    "type": "h",
    "gender": "m",
    "name": "Freddy",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "head",
    "frame": {
      "x": 43,
      "width": 37,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03456.png"
  },
  {
    "id": 927,
    "asset": 3457,
    "type": "b",
    "gender": "m",
    "name": "Freddy",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "body",
    "frame": {
      "x": 36,
      "width": 35,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03457.png"
  },
  {
    "id": 928,
    "asset": 3458,
    "type": "h",
    "gender": "m",
    "name": "Clown Evil",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "head",
    "frame": {
      "x": 31,
      "width": 30,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03458.png"
  },
  {
    "id": 929,
    "asset": 3459,
    "type": "b",
    "gender": "m",
    "name": "Clown Evil",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "body",
    "frame": {
      "x": 37,
      "width": 36,
      "height": 32
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03459.png"
  },
  {
    "id": 930,
    "asset": 3460,
    "type": "h",
    "gender": "m",
    "name": "Pirate Evil",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 43,
      "width": 43,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03460.png"
  },
  {
    "id": 931,
    "asset": 3461,
    "type": "b",
    "gender": "m",
    "name": "Pirate Evil",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 52,
      "width": 51,
      "height": 34
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03461.png"
  },
  {
    "id": 932,
    "asset": 3462,
    "type": "b",
    "gender": "m",
    "name": "Wolf",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "body",
    "frame": {
      "x": 75,
      "width": 74,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03462.png"
  },
  {
    "id": 933,
    "asset": 3463,
    "type": "h",
    "gender": "m",
    "name": "Wolf",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "head",
    "frame": {
      "x": 43,
      "width": 34,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03463.png"
  },
  {
    "id": 934,
    "asset": 3464,
    "type": "f",
    "gender": "a",
    "name": "Wolf ",
    "shop": true,
    "goldPerm": 400000,
    "cashPerm": 4000,
    "category": "flag",
    "frame": {
      "x": 45,
      "width": 44,
      "height": 36
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03464.png"
  },
  {
    "id": 935,
    "asset": 3465,
    "type": "f",
    "gender": "a",
    "name": "Halloween DB 2013",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 65,
      "width": 64,
      "height": 58
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03465.png"
  },
  {
    "id": 936,
    "asset": 3466,
    "type": "h",
    "gender": "f",
    "name": "Military",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 29,
      "height": 31
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03466.png"
  },
  {
    "id": 937,
    "asset": 3467,
    "type": "b",
    "gender": "f",
    "name": "Military",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 24
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03467.png"
  },
  {
    "id": 938,
    "asset": 3468,
    "type": "f",
    "gender": "a",
    "name": "Military",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "flag",
    "frame": {
      "x": 103,
      "width": 101,
      "height": 61
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03468.png"
  },
  {
    "id": 940,
    "asset": 3470,
    "type": "h",
    "gender": "f",
    "name": "Lady",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03470.png"
  },
  {
    "id": 941,
    "asset": 3471,
    "type": "b",
    "gender": "f",
    "name": "Lady",
    "shop": true,
    "goldPerm": 300000,
    "cashPerm": 3000,
    "category": "body",
    "frame": {
      "x": 40,
      "width": 39,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03471.png"
  },
  {
    "id": 942,
    "asset": 3472,
    "type": "f",
    "gender": "a",
    "name": "Spider Flag",
    "shop": true,
    "goldPerm": 900000,
    "cashPerm": 9000,
    "category": "flag",
    "frame": {
      "x": 65,
      "width": 63,
      "height": 64
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03472.png"
  },
  {
    "id": 943,
    "asset": 3473,
    "type": "g",
    "gender": "a",
    "name": "Sr Cat",
    "shop": true,
    "goldPerm": 250000,
    "cashPerm": 2500,
    "category": "glasses",
    "frame": {
      "x": 57,
      "width": 55,
      "height": 57
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03473.png"
  },
  {
    "id": 946,
    "asset": 2476,
    "type": "f",
    "gender": "a",
    "name": "Monster",
    "shop": true,
    "goldPerm": 800000,
    "cashPerm": 8000,
    "category": "flag",
    "frame": {
      "x": 81,
      "width": 82,
      "height": 43
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af02476.png"
  },
  {
    "id": 947,
    "asset": 3477,
    "type": "g",
    "gender": "a",
    "name": "Ball of Fire",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "glasses",
    "frame": {
      "x": 28,
      "width": 29,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03477.png"
  },
  {
    "id": 948,
    "asset": 3478,
    "type": "h",
    "gender": "m",
    "name": "(SET) Luffy ll",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 37,
      "height": 28
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03478.png"
  },
  {
    "id": 949,
    "asset": 3479,
    "type": "b",
    "gender": "m",
    "name": "(SET) Luffy ll",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 48,
      "width": 35,
      "height": 26
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03479.png"
  },
  {
    "id": 950,
    "asset": 3480,
    "type": "g",
    "gender": "a",
    "name": "I ♥ YOU",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "glasses",
    "frame": {
      "x": 50,
      "width": 49,
      "height": 50
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03480.png"
  },
  {
    "id": 951,
    "asset": 3481,
    "type": "g",
    "gender": "a",
    "name": "Eyes of Love",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "glasses",
    "frame": {
      "x": 53,
      "width": 52,
      "height": 38
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03481.png"
  },
  {
    "id": 952,
    "asset": 3482,
    "type": "g",
    "gender": "a",
    "name": "Bat ",
    "shop": true,
    "goldPerm": 500000,
    "cashPerm": 5000,
    "category": "glasses",
    "frame": {
      "x": 63,
      "width": 70,
      "height": 42
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03482.png"
  },
  {
    "id": 953,
    "asset": 3483,
    "type": "h",
    "gender": "f",
    "name": "Zamantha",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "head",
    "frame": {
      "x": 43,
      "width": 42,
      "height": 56
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03483.png"
  },
  {
    "id": 954,
    "asset": 3484,
    "type": "b",
    "gender": "f",
    "name": "Zamantha",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "body",
    "frame": {
      "x": 37,
      "width": 37,
      "height": 30
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03484.png"
  },
  {
    "id": 955,
    "asset": 3485,
    "type": "h",
    "gender": "f",
    "name": "Princess Flame",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "head",
    "frame": {
      "x": 27,
      "width": 26,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03485.png"
  },
  {
    "id": 956,
    "asset": 3486,
    "type": "b",
    "gender": "f",
    "name": "Princess Flame",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 13000,
    "category": "body",
    "frame": {
      "x": 63,
      "width": 62,
      "height": 39
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03486.png"
  },
  {
    "id": 957,
    "asset": 3487,
    "type": "f",
    "gender": "a",
    "name": "(SET) Luffy ll",
    "shop": true,
    "goldPerm": 0,
    "cashPerm": 15000,
    "category": "flag",
    "frame": {
      "x": 65,
      "width": 64,
      "height": 54
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03487.png"
  },
  {
    "id": 962,
    "asset": 3492,
    "type": "g",
    "gender": "a",
    "name": "(RARE) Cash Charger 4",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 113,
      "width": 112,
      "height": 116
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03492.png"
  },
  {
    "id": 1014,
    "asset": 3544,
    "type": "h",
    "gender": "m",
    "name": "Santa Claus DB 2013",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 41,
      "width": 37,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mh03544.png"
  },
  {
    "id": 1015,
    "asset": 3545,
    "type": "b",
    "gender": "m",
    "name": "Santa Claus DB 2013",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/mb03545.png"
  },
  {
    "id": 1016,
    "asset": 3546,
    "type": "h",
    "gender": "f",
    "name": "Mrs Claus DB 2013",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "head",
    "frame": {
      "x": 37,
      "width": 35,
      "height": 33
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fh03546.png"
  },
  {
    "id": 1017,
    "asset": 3547,
    "type": "b",
    "gender": "f",
    "name": "Mrs Claus DB 2013",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "body",
    "frame": {
      "x": 29,
      "width": 28,
      "height": 23
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/fb03547.png"
  },
  {
    "id": 1018,
    "asset": 3548,
    "type": "g",
    "gender": "a",
    "name": "Rudolf DB 2013",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "glasses",
    "frame": {
      "x": 47,
      "width": 46,
      "height": 56
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/ag03548.png"
  },
  {
    "id": 1019,
    "asset": 3549,
    "type": "f",
    "gender": "a",
    "name": "(RARE) Xmas 2013",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 102,
      "width": 101,
      "height": 86
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03549.png"
  },
  {
    "id": 1028,
    "asset": 3558,
    "type": "f",
    "gender": "a",
    "name": "Valentine's Cupid",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 41,
      "width": 40,
      "height": 40
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03558.png"
  },
  {
    "id": 1029,
    "asset": 3559,
    "type": "f",
    "gender": "a",
    "name": "Valentine's Choclate",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 30,
      "width": 29,
      "height": 27
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03559.png"
  },
  {
    "id": 1030,
    "asset": 3560,
    "type": "f",
    "gender": "a",
    "name": "Valentine's Photo",
    "shop": false,
    "goldPerm": 0,
    "cashPerm": 0,
    "category": "flag",
    "frame": {
      "x": 58,
      "width": 57,
      "height": 57
    },
    "src": "https://cdn.jsdelivr.net/gh/sdykae/Dragonbound-Clone@master/client/static/images/avatars/af03560.png"
  }
];
export const DRAGONBOUND_AVATAR_CATEGORIES = [
 { id:"all", label:"TODOS" }, { id:"head", label:"CABEÇA" }, { id:"body", label:"CORPO" }, { id:"glasses", label:"ÓCULOS" }, { id:"flag", label:"BANDEIRAS" }
] as const;
