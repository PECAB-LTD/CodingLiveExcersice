const loadBtn = document.getElementById("loadLogsBtn");
const tbody = document.getElementById("logsTableBody");
const searchLogs = document.getElementById("logSearch");
const logIdField = document.getElementById("logIdFilter");
const nextBtn = document.getElementById("nexLog");
const prevBtn = document.getElementById("prevLog");
let currentPage = 1;
let pageLimit = 10;

prevBtn.addEventListener("click", async () => {
    if (currentPage > 1) {
        currentPage = currentPage - 1;
    }

    const res = await fetch("/api/logs?page=" + currentPage + "&limit=" + pageLimit);
    const logs = await res.json();

    tbody.innerHTML = "";
    for (const log of logs) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${log.id}</td>
            <td>${log.date_time}</td>
            <td>${log.path}</td>
            <td>${log.method}</td>
        `;
        tbody.appendChild(row);
    }
});

loadBtn.addEventListener("click", async () => {
    // 1. Fetch data

    const res = await fetch("/api/logs?" + "page=" + currentPage + "&limit=" + pageLimit);
    const logs = await res.json();

    // 2. Clear old rows
    tbody.innerHTML = "";

    // 3. Insert each row cleanly under the column headers
    for (const log of logs) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${log.id}</td>
            <td>${log.date_time}</td>
            <td>${log.path}</td>
            <td>${log.method}</td>
        `;
        tbody.appendChild(row);

    }
});

nextBtn.addEventListener("click", async () => {
        // 1. Fetch data
        currentPage++;

        const res = await fetch("/api/logs?" + "page=" + currentPage + "&limit=" + pageLimit);
        const logs = await res.json();

        // 2. Clear old rows
        tbody.innerHTML = "";

        // 3. Insert each row cleanly under the column headers
        for (const log of logs) {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td>${log.id}</td>
            <td>${log.date_time}</td>
            <td>${log.path}</td>
            <td>${log.method}</td>
        `;
            tbody.appendChild(row);

        }
    });

searchLogs.addEventListener("click", async () => {
    let currentPage = 1;
    let pageLimit = 10;

    const logId = logIdField.value;

    const results = await fetch("/api/logs?id=" + logId + "&page=" + currentPage + "&limit=" + pageLimit);

    const logs = await results.json();

    tbody.innerHTML = "";

    // 3. Insert each row cleanly under the column headers
    let row = document.createElement("tr");
    row.innerHTML = `
            <td>${logs.id}</td>
            <td>${logs.date_time}</td>
            <td>${logs.path}</td>
            <td>${logs.method}</td>
        `;
    tbody.appendChild(row);
});
