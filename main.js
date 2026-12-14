
/* 1. ProjectManager 객체 생성 */

const manager = new ProjectManager();

window.manager = manager;
window.Project = Project;

/* 2. 기존 프로젝트를 객체로 생성하고 등록 */

manager.addProject(new Project(
    "TPC-H Query Plan Analysis",
    "Database Systems",
    2026,
    "Analyzed SQL query execution plans using PostgreSQL EXPLAIN and EXPLAIN ANALYZE. Studied join algorithms, scan methods, parallel execution and differences between estimated and actual row counts.",
    ["PostgreSQL", "SQL", "Query Optimization"]
));

manager.addProject(new Project(
    "PintOS - Alarm Clock",
    "Operating Systems",
    2026,
    "Implemented a thread sleeping and waking mechanism to eliminate busy waiting. Studied thread scheduling, timer interrupts and operating system resource management.",
    ["C", "Linux", "Thread Scheduling"]
));

manager.addProject(new Project(
    "PintOS - Argument Passing",
    "Operating Systems",
    2026,
    "Implemented command-line argument passing by parsing input strings and constructing the initial user stack. Studied memory layout, stack alignment and program execution.",
    ["C", "Memory Management", "User Stack"]
));

manager.addProject(new Project(
    "Algorithm Design and Analysis",
    "Algorithms",
    2026,
    "Studied algorithm design techniques, including divide and conquer, dynamic programming, sorting and time complexity analysis.",
    ["Algorithms", "Dynamic Programming", "Complexity Analysis"]
));

manager.addProject(new Project(
    "Personal Portfolio Website",
    "Object-Oriented Programming",
    2026,
    "Created and published a personal portfolio website using HTML, CSS and GitHub Pages to document my academic experience and learning progress.",
    ["HTML", "CSS", "GitHub Pages"]
));


/* 3. HTML 요소 연결 */

const projectList = document.getElementById("project-list");
const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("project-search");
const resetButton = document.getElementById("reset-button");
const resultCount = document.getElementById("result-count");


/* 4. ProjectRenderer 객체 생성 */

const renderer = new ProjectRenderer(projectList);


/* 5. 카테고리 선택 목록 자동 생성 */

manager.getCategories().forEach(category => {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);
});


/* 6. 화면 갱신 함수 */

function updateView() {
    const filteredProjects = manager.filterProjects();

    renderer.render(filteredProjects);

    resultCount.textContent =
        `${filteredProjects.length} of ${manager.getAllProjects().length} projects`;
}


/* 7. 카테고리 선택 이벤트 */

categoryFilter.addEventListener("change", () => {
    manager.setCategory(categoryFilter.value);
    updateView();
});


/* 8. 검색어 입력 이벤트 */

searchInput.addEventListener("input", () => {
    manager.setKeyword(searchInput.value);
    updateView();
});


/* 9. 초기화 버튼 이벤트 */

resetButton.addEventListener("click", () => {
    manager.reset();

    categoryFilter.value = "All";
    searchInput.value = "";

    updateView();
});


/* 10. 최초 페이지 표시 */

updateView();
