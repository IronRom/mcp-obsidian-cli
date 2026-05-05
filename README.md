<a id="readme-top"></a>

<div align="center">
  <a href="#english">English</a> &nbsp;·&nbsp; <a href="#russian">Русский</a>
</div>

---

<a id="english"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]

<br />
<div align="center">
  <h3 align="center">mcp-obsidian-cli</h3>

  <p align="center">
    MCP server that proxies the Obsidian CLI — lets Claude Desktop (and Claude mobile via dispatch) run any <code>obsidian</code> command on your Mac.
    <br />
    <a href="https://github.com/IronRom/mcp-obsidian-cli/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/IronRom/mcp-obsidian-cli/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About The Project</a></li>
    <li><a href="#built-with">Built With</a></li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

---

## About The Project

Claude Desktop runs in a sandbox and cannot execute binaries directly. This means it cannot call the `obsidian` CLI to read notes, capture tasks, or search your vault.

`mcp-obsidian-cli` bridges that gap:

```
Claude mobile / Claude Desktop
        │
        ▼
  MCP Server (this project)
        │  stdio transport
        ▼
  obsidian CLI (/usr/local/bin/obsidian)
        │
        ▼
  Your Obsidian vault(s)
```

One generic tool — `obsidian` — accepts a raw args string. No vault is hardcoded; you pass `vault=<name>` as part of the args. All 90+ obsidian CLI commands work out of the box.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Built With

[![Node.js][nodejs-shield]][nodejs-url]
[![TypeScript][typescript-shield]][typescript-url]
[![MCP SDK][mcp-shield]][mcp-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Obsidian** with the CLI enabled (`obsidian` binary at `/usr/local/bin/obsidian`)  
  Install Obsidian from [obsidian.md](https://obsidian.md) — the CLI ships with the app.

Verify:
```sh
node --version       # v18+
obsidian version     # 1.x.x
```

### Installation

No cloning required. Add the server directly to your Claude Desktop config.

1. Open (or create) the Claude Desktop MCP config file:
   ```
   ~/Library/Application Support/Claude/claude_desktop_config.json
   ```

2. Add the `obsidian` server:
   ```json
   {
     "mcpServers": {
       "obsidian": {
         "command": "npx",
         "args": ["-y", "github:IronRom/mcp-obsidian-cli"]
       }
     }
   }
   ```

3. Restart Claude Desktop.

The first run downloads and builds the server automatically via `npx`.

**Optional — custom binary path:**  
If your `obsidian` binary is not at `/usr/local/bin/obsidian`, set the env var:
```json
{
  "mcpServers": {
    "obsidian": {
      "command": "npx",
      "args": ["-y", "github:IronRom/mcp-obsidian-cli"],
      "env": {
        "OBSIDIAN_BIN": "/path/to/obsidian"
      }
    }
  }
}
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

Once installed, Claude can call the `obsidian` tool with any CLI args string.

**Show tasks due today:**
```
vault=MyVault tasks filter="due:today"
```

**Search notes:**
```
vault=MyVault search query="project alpha" limit=10
```

**Read a note:**
```
vault=MyVault read path="01 Actions/Tasks/My Task.md"
```

**Capture a new task:**
```
vault=MyVault tasknotes:capture title="Buy groceries" status=inbox priority=normal
```

**List all vaults:**
```
vaults
```

**Any obsidian command works** — the server passes args directly to the CLI without filtering.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Roadmap

- [x] Generic passthrough tool
- [x] Quoted-string-aware arg parser
- [x] `OBSIDIAN_BIN` env override
- [ ] Windows support (auto-detect obsidian binary path)
- [ ] Linux support

See [open issues](https://github.com/IronRom/mcp-obsidian-cli/issues) for proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

1. Fork the project
2. Create your branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Distributed under the MIT License. See `LICENSE` for details.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Project Link: [https://github.com/IronRom/mcp-obsidian-cli](https://github.com/IronRom/mcp-obsidian-cli)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

* [Model Context Protocol](https://modelcontextprotocol.io)
* [Obsidian](https://obsidian.md)
* [Best README Template](https://github.com/othneildrew/Best-README-Template)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<a id="russian"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]

<br />
<div align="center">
  <h3 align="center">mcp-obsidian-cli</h3>

  <p align="center">
    MCP-сервер, проксирующий Obsidian CLI — позволяет Claude Desktop (и Claude на мобильном через dispatch) запускать любые команды <code>obsidian</code> на вашем Mac.
    <br />
    <a href="https://github.com/IronRom/mcp-obsidian-cli/issues/new?labels=bug">Сообщить об ошибке</a>
    &middot;
    <a href="https://github.com/IronRom/mcp-obsidian-cli/issues/new?labels=enhancement">Предложить функцию</a>
  </p>
</div>

<details>
  <summary>Содержание</summary>
  <ol>
    <li><a href="#о-проекте">О проекте</a></li>
    <li><a href="#стек">Стек</a></li>
    <li>
      <a href="#начало-работы">Начало работы</a>
      <ul>
        <li><a href="#требования">Требования</a></li>
        <li><a href="#установка">Установка</a></li>
      </ul>
    </li>
    <li><a href="#использование">Использование</a></li>
    <li><a href="#дорожная-карта">Дорожная карта</a></li>
    <li><a href="#участие-в-разработке">Участие в разработке</a></li>
    <li><a href="#лицензия">Лицензия</a></li>
    <li><a href="#контакт">Контакт</a></li>
    <li><a href="#благодарности">Благодарности</a></li>
  </ol>
</details>

---

## О проекте

Claude Desktop работает в песочнице и не может напрямую запускать бинарники. Это означает, что он не может вызвать `obsidian` CLI для чтения заметок, захвата задач или поиска по хранилищу.

`mcp-obsidian-cli` устраняет этот разрыв:

```
Claude mobile / Claude Desktop
        │
        ▼
  MCP-сервер (этот проект)
        │  stdio transport
        ▼
  obsidian CLI (/usr/local/bin/obsidian)
        │
        ▼
  Ваши хранилища Obsidian
```

Один универсальный инструмент — `obsidian` — принимает строку аргументов. Хранилище не зашито в код; вы передаёте `vault=<имя>` как часть аргументов. Все 90+ команд obsidian CLI работают сразу.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Стек

[![Node.js][nodejs-shield]][nodejs-url]
[![TypeScript][typescript-shield]][typescript-url]
[![MCP SDK][mcp-shield]][mcp-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Начало работы

### Требования

- **Node.js** ≥ 18
- **Obsidian** с включённым CLI (бинарник `obsidian` по пути `/usr/local/bin/obsidian`)  
  Установите Obsidian с [obsidian.md](https://obsidian.md) — CLI поставляется вместе с приложением.

Проверка:
```sh
node --version       # v18+
obsidian version     # 1.x.x
```

### Установка

Клонировать репозиторий не нужно. Добавьте сервер напрямую в конфиг Claude Desktop.

1. Откройте (или создайте) файл конфигурации MCP для Claude Desktop:
   ```
   ~/Library/Application Support/Claude/claude_desktop_config.json
   ```

2. Добавьте сервер `obsidian`:
   ```json
   {
     "mcpServers": {
       "obsidian": {
         "command": "npx",
         "args": ["-y", "github:IronRom/mcp-obsidian-cli"]
       }
     }
   }
   ```

3. Перезапустите Claude Desktop.

При первом запуске `npx` автоматически скачает и соберёт сервер.

**Опционально — нестандартный путь к бинарнику:**  
Если `obsidian` находится не по пути `/usr/local/bin/obsidian`, задайте переменную окружения:
```json
{
  "mcpServers": {
    "obsidian": {
      "command": "npx",
      "args": ["-y", "github:IronRom/mcp-obsidian-cli"],
      "env": {
        "OBSIDIAN_BIN": "/путь/к/obsidian"
      }
    }
  }
}
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Использование

После установки Claude может вызывать инструмент `obsidian` с любой строкой аргументов CLI.

**Показать задачи на сегодня:**
```
vault=MyVault tasks filter="due:today"
```

**Поиск по заметкам:**
```
vault=MyVault search query="проект альфа" limit=10
```

**Прочитать заметку:**
```
vault=MyVault read path="01 Actions/Tasks/My Task.md"
```

**Захватить новую задачу:**
```
vault=MyVault tasknotes:capture title="Купить продукты" status=inbox priority=normal
```

**Список всех хранилищ:**
```
vaults
```

**Работает любая команда obsidian** — сервер передаёт аргументы напрямую CLI без фильтрации.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Дорожная карта

- [x] Универсальный инструмент-прокси
- [x] Парсер аргументов с поддержкой кавычек
- [x] Переопределение пути через `OBSIDIAN_BIN`
- [ ] Поддержка Windows (автодетект пути к бинарнику)
- [ ] Поддержка Linux

Смотрите [открытые issues](https://github.com/IronRom/mcp-obsidian-cli/issues) для предложенных функций и известных проблем.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Участие в разработке

1. Форкните проект
2. Создайте ветку (`git checkout -b feature/AmazingFeature`)
3. Зафиксируйте изменения (`git commit -m 'Add AmazingFeature'`)
4. Отправьте ветку (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Лицензия

Распространяется под лицензией MIT. Подробности в файле `LICENSE`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Контакт

Ссылка на проект: [https://github.com/IronRom/mcp-obsidian-cli](https://github.com/IronRom/mcp-obsidian-cli)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Благодарности

* [Model Context Protocol](https://modelcontextprotocol.io)
* [Obsidian](https://obsidian.md)
* [Best README Template](https://github.com/othneildrew/Best-README-Template)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/IronRom/mcp-obsidian-cli.svg?style=for-the-badge
[contributors-url]: https://github.com/IronRom/mcp-obsidian-cli/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/IronRom/mcp-obsidian-cli.svg?style=for-the-badge
[forks-url]: https://github.com/IronRom/mcp-obsidian-cli/network/members
[stars-shield]: https://img.shields.io/github/stars/IronRom/mcp-obsidian-cli.svg?style=for-the-badge
[stars-url]: https://github.com/IronRom/mcp-obsidian-cli/stargazers
[issues-shield]: https://img.shields.io/github/issues/IronRom/mcp-obsidian-cli.svg?style=for-the-badge
[issues-url]: https://github.com/IronRom/mcp-obsidian-cli/issues
[license-shield]: https://img.shields.io/github/license/IronRom/mcp-obsidian-cli.svg?style=for-the-badge
[license-url]: https://github.com/IronRom/mcp-obsidian-cli/blob/main/LICENSE
[nodejs-shield]: https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white
[nodejs-url]: https://nodejs.org
[typescript-shield]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[typescript-url]: https://www.typescriptlang.org
[mcp-shield]: https://img.shields.io/badge/MCP%20SDK-000000?style=for-the-badge&logo=anthropic&logoColor=white
[mcp-url]: https://modelcontextprotocol.io
