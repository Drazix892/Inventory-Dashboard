import { Router, type IRouter } from "express";

const router: IRouter = Router();

const DASHBOARD_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Internal Inventory Dashboard</title>
    <style>
      :root {
        color-scheme: light;
        --bg: #f5f6f8;
        --card: #ffffff;
        --border: #e3e6eb;
        --text: #1f2933;
        --muted: #6b7480;
        --accent: #2f6feb;
        --high: #d64545;
        --medium: #d8a210;
        --low: #2f9e44;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        background: var(--bg);
        color: var(--text);
      }
      header {
        padding: 24px 32px;
        background: var(--card);
        border-bottom: 1px solid var(--border);
      }
      header h1 { margin: 0 0 4px; font-size: 20px; }
      header p { margin: 0; color: var(--muted); font-size: 14px; }
      main { padding: 24px 32px; max-width: 960px; margin: 0 auto; }
      .toolbar {
        display: flex;
        gap: 8px;
        align-items: center;
        margin-bottom: 16px;
      }
      .toolbar select, .toolbar button {
        padding: 8px 12px;
        font-size: 14px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--card);
        cursor: pointer;
      }
      .toolbar button.primary {
        background: var(--accent);
        color: white;
        border-color: var(--accent);
      }
      table {
        width: 100%;
        border-collapse: collapse;
        background: var(--card);
        border: 1px solid var(--border);
        border-radius: 8px;
        overflow: hidden;
      }
      th, td {
        text-align: left;
        padding: 12px 16px;
        border-bottom: 1px solid var(--border);
        font-size: 14px;
      }
      th { background: #fafbfc; color: var(--muted); font-weight: 600; }
      tr:last-child td { border-bottom: none; }
      tr.out-of-stock td {
        background: #fde2e2;
        color: var(--high);
        font-weight: 600;
      }
      tr.out-of-stock .badge { background: #f8caca; color: var(--high); }
      .badge {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        text-transform: capitalize;
      }
      .badge.high   { background: #fde2e2; color: var(--high); }
      .badge.medium { background: #fcefcf; color: var(--medium); }
      .badge.low    { background: #d8f5dd; color: var(--low); }
      .stock-zero { color: var(--high); font-weight: 600; }
      #status {
        margin-top: 12px;
        font-size: 13px;
        color: var(--muted);
        min-height: 18px;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>Internal Inventory Dashboard</h1>
      <p>A practice scaffold — improve the filtering and error handling!</p>
    </header>
    <main>
      <div class="toolbar">
        <label for="priority">Priority:</label>
        <select id="priority">
          <option value="">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button id="refresh">Refresh</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Stock</th>
            <th>Priority</th>
            <th></th>
          </tr>
        </thead>
        <tbody id="items"></tbody>
      </table>
      <div id="status"></div>
    </main>

    <script>
      // TODO (Improve internal software):
      //   The frontend currently assumes every fetch succeeds. Add proper
      //   error handling (network errors, non-2xx responses, empty results)
      //   and surface friendly messages to the user.
      const itemsEl  = document.getElementById("items");
      const statusEl = document.getElementById("status");
      const priorityEl = document.getElementById("priority");
      const refreshEl  = document.getElementById("refresh");

      async function loadInventory() {
        statusEl.textContent = "Loading...";
        const priority = priorityEl.value;
        const url = "/api/inventory" + (priority ? "?priority=" + encodeURIComponent(priority) : "");

        const res = await fetch(url);
        const data = await res.json();

        itemsEl.innerHTML = "";
        for (const item of data.items) {
          const tr = document.createElement("tr");
          if (item.stock === 0) {
            tr.classList.add("out-of-stock");
          }
          tr.innerHTML =
            "<td>" + item.id + "</td>" +
            "<td>" + item.name + "</td>" +
            "<td class='" + (item.stock === 0 ? "stock-zero" : "") + "'>" + item.stock + "</td>" +
            "<td><span class='badge " + item.priority + "'>" + item.priority + "</span></td>" +
            "<td><button data-id='" + item.id + "' data-name='" + item.name + "'>Notify</button></td>";
          itemsEl.appendChild(tr);
        }
        statusEl.textContent = "Loaded " + data.items.length + " item(s).";
      }

      async function notify(itemId, name) {
        statusEl.textContent = "Sending notification for " + name + "...";
        const res = await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            itemId: Number(itemId),
            message: "Low stock alert for " + name,
          }),
        });
        const data = await res.json();
        statusEl.textContent = "Notification sent at " + data.sentAt;
      }

      itemsEl.addEventListener("click", (e) => {
        const target = e.target;
        if (target instanceof HTMLButtonElement && target.dataset.id) {
          notify(target.dataset.id, target.dataset.name);
        }
      });
      refreshEl.addEventListener("click", loadInventory);
      priorityEl.addEventListener("change", loadInventory);

      loadInventory();
    </script>
  </body>
</html>`;

router.get(["/dashboard", "/dashboard/"], (_req, res) => {
  res.type("html").send(DASHBOARD_HTML);
});

export default router;
