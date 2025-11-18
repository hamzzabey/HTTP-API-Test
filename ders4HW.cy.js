describe("Postman Echo API Tests", () => {
  const baseUrl = "https://postman-echo.com";

  // 1) GET isteği
  it("GET basic test", () => {
    cy.request({
      method: "GET",
      url: `${baseUrl}/get`,
      qs: { testParam: "123" }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body.args).to.have.property("testParam", "123");
    });
  });

  // 2) GET - Header testi
  it("GET with custom header", () => {
    cy.request({
      method: "GET",
      url: `${baseUrl}/get`,
      headers: { "User-Agent": "Cypress-Test" }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body.headers).to.have.property("user-agent", "Cypress-Test");
    });
  });

  // 3) GET - Query parametre dinamik
  it("GET with random query param", () => {
    const rand = Math.floor(Math.random() * 1000);
    cy.request({
      method: "GET",
      url: `${baseUrl}/get`,
      qs: { randValue: rand }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(Number(res.body.args.randValue)).to.eq(rand);
    });
  });

  // 4) GET - Response body key kontrolü
  it("GET response body keys", () => {
    cy.request(`${baseUrl}/get`).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.keys("args", "headers", "url");
    });
  });

  // 5) GET - Response time kontrolü
  it("GET response time < 1000ms", () => {
    cy.request(`${baseUrl}/get`).then(res => {
      expect(res.duration).to.be.lessThan(1000);
    });
  });

  // 6) POST basic test
  it("POST basic test", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/post`,
      body: { name: "Hamza", job: "Tester" },
      headers: { "Content-Type": "application/json" }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body.json).to.deep.eq({ name: "Hamza", job: "Tester" });
    });
  });

  // 7) POST - Header test
  it("POST with custom header", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/post`,
      body: { item: "Book" },
      headers: { "X-Custom-Header": "Cypress-Test" }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body.headers).to.have.property("x-custom-header", "Cypress-Test");
    });
  });

  // 8) POST - Query parametre ile
  it("POST with query params", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/post`,
      qs: { q: "search" },
      body: { id: 1 }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body.args).to.have.property("q", "search");
    });
  });

  // 9) POST - Rastgele body
  it("POST with random data", () => {
    const rand = Math.floor(Math.random() * 1000);
    cy.request({
      method: "POST",
      url: `${baseUrl}/post`,
      body: { randomNumber: rand }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body.json.randomNumber).to.eq(rand);
    });
  });

  // 10) POST - Response time kontrolü
  it("POST response time < 2000ms", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/post`,
      body: { test: "time" }
    }).then(res => {
      expect(res.duration).to.be.lessThan(1000);
    });
  });
});
