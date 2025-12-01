# Git Readme Maker
![thumbnail](./public/assets/landingPage-ca93ebf2-dd09-43ea-b508-09ea37306719)
## 🗂️  Description

The Git Readme Maker is a tool designed to simplify the process of creating high-quality README files for GitHub repositories. It analyzes a repository's structure, languages, and contributors, then generates a customized README.md file. This project is perfect for developers looking to streamline their workflow and create professional-looking README files.

The Git Readme Maker is built with Next.js, TypeScript, and utilizes various libraries to provide a seamless user experience. It allows users to input a repository URL, analyze the repository, and generate a README file.

## ✨ Key Features

### **Repository Analysis**
* Analyzes repository structure, languages, and contributors
* Provides insights into repository metadata

### **README Generation**
* Generates customized README.md files
* Utilizes Google Generative AI model for content creation

### **User Interface**
* Interactive and user-friendly interface
* Allows users to input repository URL and customize README file

## 🗂️ Folder Structure

```mermaid
graph TD;
  src-->components;
  src-->lib;
  src-->app;
  components-->ui;
  lib-->github;
  app-->page;
```

## 🛠️ Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-000?logo=next.js&logoColor=white&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white&style=for-the-badge)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwind-css&logoColor=white&style=for-the-badge)
![Google Generative AI](https://img.shields.io/badge/Google_Generative_AI-4285F4?logo=google&logoColor=white&style=for-the-badge)

## ⚙️ Setup Instructions

* Clone the repository: `https://github.com/ausafulislam/git_readme_maker.git`
* Install dependencies: `npm install`
* Start the development server: `npm run dev`

## 📁 Configuration Files

The project uses various configuration files to manage dependencies, scripts, and settings.

* `package.json`: defines project metadata, scripts, dependencies, and devDependencies
* `next.config.ts`: defines Next.js configuration settings
* `tsconfig.json`: defines TypeScript compiler options
* `eslint.config.mjs`: defines ESLint configuration settings
* `postcss.config.mjs`: defines PostCSS configuration settings

## 🤖 GitHub Actions

The project utilizes GitHub Actions to automate workflows and streamline the development process.

## 📝 README Generation

The README generation process involves analyzing the repository, fetching metadata, and generating a customized README.md file.

* `src/lib/github.ts`: provides functions for interacting with GitHub repositories
* `src/components/RepoAnalysis.tsx`: displays information about a GitHub repository
* `src/components/ReadmePreview.tsx`: previews README content

## 📊 Repository Analysis

The repository analysis process involves fetching metadata about a GitHub repository.

* `src/lib/github.ts`: provides functions for analyzing repository metadata
* `src/components/RepoAnalysis.tsx`: displays information about a GitHub repository

## 💻 Code Structure

The project follows a modular code structure, with separate directories for components, libraries, and pages.

* `src/components`: contains reusable UI components
* `src/lib`: contains utility functions and libraries
* `src/app`: contains Next.js page components

## 📝 Contributing

While contributions are not formally accepted, you can fork the repository and modify it to suit your needs. Make sure to follow the project's code structure and guidelines.



<br><br>
<div align="center">
<img src="https://avatars.githubusercontent.com/u/165744535?v=4" width="120" />
<h3>Ausaf ul Islam</h3>
<p>Software Developer, Tech Explorer, and Problem Solver with a passion for growing in computer science.</p>
</div>
<br>
<p align="right">
<img src="https://gitfull.vercel.app/appLogo.png" width="20"/>  <a href="https://gitfull.vercel.app">Made by GitFull</a>
</p>
    