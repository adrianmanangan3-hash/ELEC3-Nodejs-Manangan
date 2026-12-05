# ELEC 3 - Node.js

Name: Adrian Romeo D. Manangan | Course: ELEC 3 - Node.js

## Activities

| Activity | Description                                                    | Folder                                        |
| -------- | -------------------------------------------------------------- | --------------------------------------------- |
| N1       | Project setup with npm, `package.json`, and installed packages | [Set1/n1-setup](Set1/n1-setup/)               |
| N2       | Modular calculator using custom modules and `process.argv`     | [Set1/n2-calculator](Set1/n2-calculator/)     |
| N3       | File manager using the `fs` and `path` modules                 | [Set1/n3-file-manager](Set1/n3-file-manager/) |

N1 written answers: [N1_answers.docx](Set1/N1_answers.docx)

## How to run

Install [Node.js](https://nodejs.org/) and npm before running these projects. Run each command from a terminal.

### N1

```powershell
cd Set1/n1-setup
npm install
npm start
```

### N2

```powershell
cd Set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8 4
node index.js divide 12 0
node index.js power 12 8
```

Supported operations: `add`, `subtract`, `multiply`, `divide`, and `average`. The last two commands demonstrate the division-by-zero and unknown-operation errors.

### N3

```powershell
cd Set1/n3-file-manager
node index.js create readme-demo.txt "Hello"
node index.js read readme-demo.txt
node index.js update readme-demo.txt "More text"
node index.js list
node index.js delete readme-demo.txt
```

## Screenshots

### N1

![N1 npm start output](Set1/n1-setup/screenshot/n1screenshot.png)

The version check and finished `package.json` screenshots still need to be added.

### N2

![N2 calculator output](Set1/n2-calculator/screenshot/n2screenshot.png)

The screenshot still needs to show subtraction and both error cases.

### N3

![N3 file manager output](Set1/n3-file-manager/screenshot/n3screenshot.png)

### N4

![N4 n4-server](set2/n4-server/screenshots/about.png)
![N4 n4-server](set2/n4-server/screenshots/contact.png)
![N4 n4-server](set2/n4-server/screenshots/home.png)
![N4 n4-server](set2/n4-server/screenshots/not-found.png)

### N5

![N5 n5-api](set2/n5-api/screenshots/api_running.png)
![N5 n5-api](set2/n5-api/screenshots/deletebyID.png)
![N5 n5-api](set2/n5-api/screenshots/get.png)
![N5 n5-api](set2/n5-api/screenshots/getbyID.png)
![N5 n5-api](set2/n5-api/screenshots/post.png)
![N5 n5-api](set2/n5-api/screenshots/put.png)

### N6

![N6 n6-middleware](set2/n6-middleware/screenshots/running_n6.png)
![N6 n6-middleware](set2/n6-middleware/screenshots/get_n6.png)
![N6 n6-middleware](set2/n6-middleware/screenshots/getbyid_n6.png)
![N6 n6-middleware](set2/n6-middleware/screenshots/post_n6.png)
![N6 n6-middleware](set2/n6-middleware/screenshots/put_n6.png)
