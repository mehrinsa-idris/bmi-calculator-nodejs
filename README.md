# Assignment 1: BMI Calculator with Routing in Node.js

## Student Information

- **Name:** Mekhrinsa Idrissova
- **Group:** SE-2510
- **Course:** Web Technologies 2 (Back End)

## 1. Project Objective

The goal of this assignment is to build a BMI (Body Mass Index) Calculator web app using Node.js and Express.

Users enter their weight and height, and the app calculates their BMI and shows which weight category they fall into.

## 2. Project Setup

First, I started a new Node.js project with this command:

```bash
npm init -y
```

Next, I installed Express:

```bash
npm install express
```

The `package.json` file keeps track of basic project information and installed packages.

## 3. Express Server

I set up a local server using Express.

It runs on port 3000, so you can open the app in a browser at:

`http://localhost:3000`

## 4. Middleware and Request Parsing

I added this line of middleware:

```javascript
app.use(express.urlencoded({ extended: true }));
```

It reads the data sent from the HTML form and saves it inside `req.body` so the server can use it.

## 5. GET Route

I created a `GET /` route that shows the BMI Calculator page.

The form has two fields:

- Weight (kg)
- Height (m)

Users fill in these fields and click submit to calculate their BMI.

## 6. POST Route and BMI Calculation

I created a `POST /calculate-bmi` route to handle the submitted form data.

Here is what the code does:

- Gets the weight and height from `req.body`.
- Turns the input values from text into numbers.
- Checks that both numbers are valid and greater than zero.
- Calculates the BMI using this formula:

**BMI = Weight (kg) / Height² (m²)**

Then, it matches the number to a BMI category:

| BMI | Category |
|---|---|
| BMI < 18.5 | Underweight |
| 18.5 ≤ BMI < 24.9 | Normal weight |
| 25 ≤ BMI < 29.9 | Overweight |
| BMI ≥ 30 | Obese |

Finally, the result shows up on the web page.

## 7. User Interface and CSS Styling

I built a clean, responsive design using HTML and CSS.

The design includes:

- A soft pink and lavender color theme.
- Styled input boxes and buttons.
- Rounded containers and a neat layout.
- Different colors for each BMI result category.
- A layout that adjusts to different screen sizes.

Each BMI category is highlighted in its own color so it is easy to read.

## 8. Screenshots

Here are screenshots showing the project structure, code implementation, and application functionality.

### 8.1 Project Structure
![Project Structure](screenshots/01-project.png)

### 8.2 Express Server and GET Route
![Express Server and GET Route](screenshots/02-server-get.png)

### 8.3 POST Route and BMI Calculation
![POST Route and BMI Calculation](screenshots/03-post-calculation.png)

### 8.4 Result Display and Server Startup
![Result Display and Server Startup](screenshots/04-response-server.png)

### 8.5 BMI Calculator Form
![BMI Calculator Form](screenshots/05-calculator-form.png)

### 8.6 Normal Weight Result
![Normal Weight Result](screenshots/06-normal.png)

### 8.7 Underweight Result
![Underweight Result](screenshots/07-underweight.png)

### 8.8 Overweight Result
![Overweight Result](screenshots/08-overweight.png)

### 8.9 Obese Result
![Obese Result](screenshots/09-obese.png)

## 9. Summary

In this assignment, I got hands-on practice with Node.js and Express. I learned how to start a server, add middleware, handle GET and POST requests, read form data, check user inputs, and calculate BMI.

I also practiced my HTML and CSS skills by building a responsive page with a soft pink and lavender theme.

Overall, this project helped me understand the basics of backend development and how web apps handle user requests.