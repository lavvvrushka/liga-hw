class FetchClient {
  constructor() {
    this.baseUrl = "https://hacker-news.firebaseio.com/v0/";
  }

  async get(path) {
    const response = await fetch(this.baseUrl + path);

    if (!response.ok) {
      throw new Error(`Ошибка запроса: ${response.status}`);
    }

    return await response.json();
  }

  getTopStories() {
    return this.get("topstories.json");
  }

  getNewStories() {
    return this.get("newstories.json");
  }

  getItem(id) {
    return this.get(`item/${id}.json`);
  }

  getUser(username) {
    return this.get(`user/${username}.json`);
  }
}

class XMLHttpRequestClient {
  constructor() {
    this.baseUrl = "https://hacker-news.firebaseio.com/v0/";
  }

  get(path) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.open("GET", this.baseUrl + path);

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const data = JSON.parse(xhr.responseText);
            resolve(data);
          } catch (error) {
            reject(error);
          }
        } else {
          reject(new Error(`Ошибка запроса: ${xhr.status}`));
        }
      };

      xhr.onerror = () => {
        reject(new Error("Ошибка сети"));
      };

      xhr.send();
    });
  }

  getTopStories() {
    return this.get("topstories.json");
  }

  getNewStories() {
    return this.get("newstories.json");
  }

  getItem(id) {
    return this.get(`item/${id}.json`);
  }

  getUser(username) {
    return this.get(`user/${username}.json`);
  }
}

class Controller {
  constructor(client) {
    this.client = client;
  }

  getTopStories() {
    return this.client.getTopStories();
  }

  getNewStories() {
    return this.client.getNewStories();
  }

  getItem(id) {
    return this.client.getItem(id);
  }

  getUser(username) {
    return this.client.getUser(username);
  }
}

async function testApi(controller, name) {
  try {
    const topStories = await controller.getTopStories();

    console.log(`${name} — Популярные публикации:`, topStories);

    const newStories = await controller.getNewStories();

    console.log(`${name} — Новые публикации:`, newStories);

    if (topStories.length > 0) {
      const story = await controller.getItem(topStories[0]);

      console.log(`${name} — Информация о публикации:`, story);

      if (story && story.by) {
        const user = await controller.getUser(story.by);

        console.log(`${name} — Информация об авторе:`, user);
      }
    }
  } catch (error) {
    console.error(`${name} — Ошибка:`, error);
  }
}

const fetchController = new Controller(new FetchClient());

const xhrController = new Controller(new XMLHttpRequestClient());

testApi(fetchController, "Fetch");

testApi(xhrController, "XMLHttpRequest");
