# M2Analytics

M2Analytics is an independent technical publication focused on Artificial Intelligence, Data Science, Data Engineering, Cloud Infrastructure and Software Engineering.

The website publishes technical articles, comparisons, explanations and practical guides to help readers understand modern technology.

## 1. Technologies Used

The website is built using:

- **Python**: Main programming language.
- **Flask**: Python web framework.
- **HTML**: Website page structure.
- **CSS**: Website design and layouts.
- **JavaScript**: Interactive website features.
- **JSON**: Stores article information.

## 2. Requirements

Before running the website, install:

1. Python 3.10 or newer.
2. Git.
3. A code editor such as Visual Studio Code.

Check whether Python is installed:

```bash
python --version
```

On some systems, use:

```bash
python3 --version
```

Check Git:

```bash
git --version
```

## 3. Download the Project

Clone the repository:

```bash
git clone https://github.com/MahimnaDarji/M2AnalyticsWebsite.git
```

Move into the project folder:

```bash
cd M2AnalyticsWebsite
```

Replace `https://github.com/MahimnaDarji/M2AnalyticsWebsite.git` with the actual GitHub repository URL.

## 4. Create a Virtual Environment

A virtual environment keeps the Python packages required by this project separate from other Python projects.

### Windows (PowerShell)

```powershell
python -m venv .venv
```

Activate it:

```powershell
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then activate the environment again.

### macOS / Linux

Create the environment:

```bash
python3 -m venv .venv
```

Activate it:

```bash
source .venv/bin/activate
```

## 5. Install Dependencies

First, make sure your repository contains `requirements.txt`.

Install all required packages:

### Windows

```powershell
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

### macOS / Linux

```bash
python3 -m pip install --upgrade pip
python3 -m pip install -r requirements.txt
```

If `requirements.txt` is missing, check the project's dependencies before installing packages individually.

## 6. Project Structure

The main project folders are organised as follows:

```text
M2Analytics/
│
├── app.py
│
├── data/
│   └── blogs.json
│
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── insights.html
│   ├── article.html
│   ├── topics.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
│
├── static/
│   ├── css/
│   ├── js/
│   └── images/
│
├── requirements.txt
├── .gitignore
└── README.md
```

Some folders may contain additional files as the website develops.

### What are these folders?

- `app.py`: Main Flask application. It manages website routes and page rendering.
- `data/`: Contains the article database.
- `templates/`: Contains the HTML pages.
- `static/css/`: Contains website stylesheets.
- `static/js/`: Contains JavaScript files.
- `static/images/`: Contains website images and illustrations.
- `requirements.txt`: Lists the Python packages needed to run the website.

## 7. Run the Website

Make sure your virtual environment is activated.

Start the Flask application:

```bash
python app.py
```

If everything is configured correctly, Flask will start the local development server.

Open your browser and visit:

**http://127.0.0.1:5000/**

You can access the main pages using these URLs:

| Page | URL |
|---|---|
| Homepage | `/` |
| Insights | `/insights` |
| Topics | `/topics` |
| About | `/about` |
| Contact | `/contact` |

To stop the server, press:

```text
CTRL + C
```

## 8. Understanding the Article Database

Article information is stored in:

```text
data/blogs.json
```

The website reads this file to display articles across the homepage, Insights page, Topics page and individual article pages.

Each article contains information such as:

- Title
- Description
- Category
- URL slug
- Publication date
- Reading time
- Article URL
- Featured status
- Cover image

When adding a new article, follow the existing JSON structure.

**Important:** Keep valid JSON formatting. An extra comma or missing quotation mark can prevent the database from loading correctly.

Always create a backup before modifying the article database.

## 9. Adding Images

Website images are stored inside:

```text
static/images/
```

Images can be organised into folders such as:

```text
static/images/
├── heroes/
├── landscapes/
├── territories/
└── articles/
```

To use an image inside an HTML template, use Flask's static file path:

```html
<img
    src="{{ url_for('static', filename='images/articles/example.webp') }}"
    alt="Article cover">
```

Use descriptive filenames and optimise images before adding them to the repository.

## 10. Common Problems

### Python command not recognised

Install Python and make sure it is added to your system PATH.

### Flask module not found

Activate your virtual environment and install dependencies:

```bash
python -m pip install -r requirements.txt
```

### Port 5000 is already in use

Another application may already be using the port.

Stop the other application or configure Flask to use another available port.

### Template not found

Check that the HTML file exists inside the `templates/` directory and that the filename matches the one used in `render_template()`.

### Images or CSS are not loading

Check that:

- The image or CSS file exists.
- The filename is correct.
- The file is inside the `static/` directory.
- The HTML template uses the correct `url_for('static', ...)` path.

Try a hard refresh in your browser:

```text
CTRL + SHIFT + R
```

### Article not appearing

Check `data/blogs.json` and verify that the article has the correct category, slug and other required fields.

## 11. Development Notes

A few things to remember when working on this project:

- Keep HTML templates inside `templates/`.
- Keep CSS files inside `static/css/`.
- Keep JavaScript files inside `static/js/`.
- Keep images inside `static/images/`.
- Keep article information inside `data/blogs.json`.
- Do not upload your virtual environment.
- Do not upload passwords, API keys or private configuration files.
- Create backups before making major changes.
- Test the website locally before pushing changes to GitHub.

The current Flask application is configured for local development. It should not be treated as a production deployment without additional security and hosting configuration.

## 12. Contributing

If you want to improve the website:

1. Clone the repository.
2. Create and activate a virtual environment.
3. Install the required dependencies.
4. Make your changes.
5. Test the website locally.
6. Commit and push your changes through Git.

Please keep the existing folder structure and coding conventions consistent.

---

## M2Analytics

**Explore. Understand. Build.**

An independent publication exploring the technology and engineering shaping modern systems.