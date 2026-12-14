
/* 1. 개별 프로젝트의 정보와 동작 관리 */
class Project {
    #title;
    #category;
    #year;
    #description;
    #tags;

    constructor(title, category, year, description, tags) {
        if (typeof title !== "string" || title.trim() === "") {
            throw new Error("Project title cannot be empty.");
        }

        this.#title = title.trim();
        this.#category = category;
        this.#year = year;
        this.#description = description;
        this.#tags = [...tags];
    }

    get title() {
        return this.#title;
    }

    get category() {
        return this.#category;
    }

    get year() {
        return this.#year;
    }

    get description() {
        return this.#description;
    }

    get tags() {
        return [...this.#tags];
    }

    matchesCategory(category) {
        return category === "All" ||
               this.#category === category;
    }

    matchesKeyword(keyword) {
        const text = [
            this.#title,
            this.#description,
            ...this.#tags
        ].join(" ").toLowerCase();

        return text.includes(keyword.trim().toLowerCase());
    }
}


/* 2. 전체 프로젝트 및 검색 조건 관리 */
class ProjectManager {
    #projects = [];
    #selectedCategory = "All";
    #keyword = "";

    addProject(project) {
        if (!(project instanceof Project)) {
            throw new Error("Only Project objects can be added.");
        }

        this.#projects.push(project);
    }

    getAllProjects() {
        return [...this.#projects];
    }

    getCategories() {
        return [
            "All",
            ...new Set(
                this.#projects.map(project => project.category)
            )
        ];
    }

    setCategory(category) {
        if (!this.getCategories().includes(category)) {
            throw new Error("Invalid category.");
        }

        this.#selectedCategory = category;
    }

    setKeyword(keyword) {
        this.#keyword = keyword;
    }

    filterProjects() {
        return this.#projects.filter(project =>
            project.matchesCategory(this.#selectedCategory) &&
            project.matchesKeyword(this.#keyword)
        );
    }

    reset() {
        this.#selectedCategory = "All";
        this.#keyword = "";
    }
}


/* 3. 프로젝트 카드 생성 및 화면 표시 */
class ProjectRenderer {
    #container;

    constructor(container) {
        this.#container = container;
    }

    createCard(project) {
        const card = document.createElement("div");
        card.className = "card";

        const date = document.createElement("span");
        date.className = "date";
        date.textContent =
            `${project.category} · ${project.year}`;

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        card.append(date, title, description);

        project.tags.forEach(tag => {
            const tagElement = document.createElement("span");
            tagElement.className = "tag";
            tagElement.textContent = tag;
            card.appendChild(tagElement);
        });

        return card;
    }

    showEmptyMessage() {
        const message = document.createElement("p");
        message.textContent = "No projects found.";
        this.#container.appendChild(message);
    }

    render(projects) {
        this.#container.replaceChildren();

        if (projects.length === 0) {
            this.showEmptyMessage();
            return;
        }

        projects.forEach(project => {
            this.#container.appendChild(
                this.createCard(project)
            );
        });
    }
}
