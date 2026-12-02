function generateMatrix() {

    let n = Number(document.getElementById("facultyCount").value);

    if (!Number.isInteger(n) || n < 2 || n > 10) {
        alert("Enter faculty members between 2 and 10");
        return;
    }

    let html = "<h3>Enter Allocation Cost Matrix</h3>";
    html += "<table><tr><th>Faculty</th>";

    for (let j = 0; j < n; j++) {
        html += `<th>Duty ${j + 1}</th>`;
    }

    html += "</tr>";

    for (let i = 0; i < n; i++) {

        html += `<tr><th>Faculty ${i + 1}</th>`;

        for (let j = 0; j < n; j++) {

            html += `
                <td>
                <input type="number"
                id="cost-${i}-${j}"
                value="0" min="0">
                </td>`;
        }

        html += "</tr>";
    }

    html += "</table>";

    html += `
        <button onclick="solveAssignment()">
        Calculate Optimal Assignment
        </button>
    `;

    document.getElementById("matrixSection").innerHTML = html;
    document.getElementById("result").innerHTML = "";
}


function solveAssignment() {

    let n = Number(document.getElementById("facultyCount").value);
    let cost = [];

    for (let i = 0; i < n; i++) {

        let row = [];

        for (let j = 0; j < n; j++) {

            let input = document.getElementById(`cost-${i}-${j}`);
            let value = Number(input.value);

            if (input.value.trim() === "" || !Number.isFinite(value) || value < 0) {
                alert("Enter valid non-negative costs.");
                return;
            }

            row.push(value);
        }

        cost.push(row);
    }

    let u = Array(n + 1).fill(0);
    let v = Array(n + 1).fill(0);
    let p = Array(n + 1).fill(0);
    let way = Array(n + 1).fill(0);

    for (let i = 1; i <= n; i++) {

        p[0] = i;

        let j0 = 0;
        let minv = Array(n + 1).fill(Infinity);
        let used = Array(n + 1).fill(false);

        do {

            used[j0] = true;

            let i0 = p[j0];
            let delta = Infinity;
            let j1 = 0;

            for (let j = 1; j <= n; j++) {

                if (!used[j]) {

                    let cur = cost[i0 - 1][j - 1] - u[i0] - v[j];

                    if (cur < minv[j]) {
                        minv[j] = cur;
                        way[j] = j0;
                    }

                    if (minv[j] < delta) {
                        delta = minv[j];
                        j1 = j;
                    }
                }
            }

            for (let j = 0; j <= n; j++) {

                if (used[j]) {
                    u[p[j]] += delta;
                    v[j] -= delta;
                } else {
                    minv[j] -= delta;
                }
            }

            j0 = j1;

        } while (p[j0] !== 0);

        do {

            let j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;

        } while (j0 !== 0);
    }

    let assignments = [];
    let total = 0;

    for (let j = 1; j <= n; j++) {

        let faculty = p[j] - 1;
        let duty = j - 1;
        let value = cost[faculty][duty];

        total += value;

        assignments.push({
            faculty: faculty + 1,
            duty: duty + 1,
            cost: value
        });
    }

    let html = "<h2>Optimal Assignment Results</h2>";

    html += `
        <table>
        <tr>
        <th>Faculty</th>
        <th>Assigned Duty</th>
        <th>Cost</th>
        </tr>
    `;

    assignments.forEach(item => {

        html += `
            <tr>
            <td>Faculty ${item.faculty}</td>
            <td>Duty ${item.duty}</td>
            <td>${item.cost}</td>
            </tr>
        `;
    });

    html += "</table>";

    html += `<h2>Minimum Total Cost = ${total}</h2>`;

    document.getElementById("result").innerHTML = html;
}