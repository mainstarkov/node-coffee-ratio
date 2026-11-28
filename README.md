# Кофе по весам

**[Попробовать демо](https://mainstarkov.github.io/node-coffee-ratio/)**

Калькулятор для фильтр-кофе. По весу кофе и пропорции рассчитывает, сколько граммов воды понадобится.

[Открыть демо](https://mainstarkov.github.io/node-coffee-ratio/)

## Возможности

- Принимает массу в граммах и число частей воды на одну часть кофе.
- Проверяет диапазон значений через поля формы.
- Пересчитывает результат в браузере.

## Скачать и запустить

**Требования.** Node.js 22+. Устанавливать пакеты не нужно.

Скачайте [ZIP исходников](https://github.com/mainstarkov/node-coffee-ratio/archive/refs/heads/main.zip) и откройте папку `node-coffee-ratio-main` **или** клонируйте репозиторий:

```sh
git clone https://github.com/mainstarkov/node-coffee-ratio.git
cd node-coffee-ratio
```

Выполните в этой папке:

```sh
node main.mjs
```

Откройте http://127.0.0.1:3000. Сервер слушает только ваш компьютер. Для порта 3001 в macOS или Linux выполните `PORT=3001 node main.mjs`. В Windows PowerShell сначала задайте `$env:PORT = '3001'`, затем выполните `node main.mjs`.

## Проверить работу

Введите 20 г и пропорцию 1:16. Результат — 320 г воды.

## Как устроено

`index.html`, `style.css` и `app.js` отвечают за форму и расчёт. `main.mjs` отдаёт эти файлы по HTTP.
