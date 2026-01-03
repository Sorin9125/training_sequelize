# Temă individuală training Sequelize


ASE-ul are nevoie de voi. Va trebui să creați o bază de date pentru a-i putea ajuta să-și gestioneze studenții. Aceștia au nevoie de o tabelă students, o tabelă groups și o tabelă teachers. Relațiile dintre tabele sunt următoarele: **students - groups (1:N)** și **groups - teachers (M:N)**. Tabela de joncțiune va fi **orar**. 


### Definirea termenilor

#### **Student**
```json
{
    firstName: STRING,
    lastName: INTEGER,
    year: INTEGER,
    age: INTEGER,
    specialization: STRING,
    isIntegralist: BOOL,
}
```
#### **Teachers**
```json
{
    firstName: STRING,
    lastName: STRING,
    subject: STRING,
    wage: INTEGER,
    terminatLevel: INTEGER,
}
```
#### **Groups**
```json
{
    number: INTEGER,
    remainingSpots: INTEGER,
    batch: INTGER, 
}
```
#### **Schedule**
```json
{
    weekDay: STRING,
    startHour: STRING,
}
```

# Set-up

## Vă rugăm să rezolvați tema pe un branch nou atașat de cel care se numește 'tema'. Acesta se va numi nume-prenume. După ce terminați vă așteptăm cu mesaj în privat ori la mine (Sorin), la Luca sau la Iustin. 

### Disclaimer❌❌Folosirea instrumentelor de inteligență artificială (ex. ChatGPT, Claude, Gemini, Copilot) nu este deloc încurajată❌❌

## Cerințe

- Crează o bază de date în Laragon cu numele `tema_training_sequelize` - **atenție** foloșiți un fișier **.env** pentru a folosi variabilele de mediu
- Crează conexiunea la baza de date în directorul /config
- Crează modelele pentru tabele și legăturile dintre acestea în directorul /models
- Creează o rută de reset pentru a inițializa tabelele 
- Realizează C.R.U.D-ul pentru toate tabelele în directorul /controllers
---
**Observație**: rutarea aplicației este în directorul /routes pentru C.R.U.D. dar este comentată. Pentru următoarele cerințe va trebui să vă creați voi controllere și rute acolo unde credeți de cuviință. 

- Adăugați validări de tip regex în controllere, acolo unde este cazul
- Asigurați-vă ca în momentul în care adăugați un student numărul rămas de locuri în acea grupă scade și dacă ștergeți un student numărul crește (**un student nu poate să fie adăugat într-o grupă fără locuri**)
- Întoarceți toți studenții dintr-o grupă. Id-ul grupei o să fie trimis prin params. Adăugați validările pe care le considerați necesare.
- Întoarceți toate grupele la care predă un profesor și în ce zile ale săptămânii are ore cu ele. Id-ul profesorului o să fie primit prin params.
- Întoarceți toate grupele care au ore într-o zi a săptămânii. Ziua o să fie trimisă prin body.
- Asigurațivă că atunci când ștergeți un profesor sau o grupă orarul se actualizează corespunzător
- Întoarceți profesorii care au un nivel de terminat mai mare sau egal decât o valoarea primită prin body
- (Bonus) Clean code. Vă lăsăm [aici](<https://gitlab.com/itsisc/clean-code-sisc/-/wikis/home/Javascript/Backend>) un repo cu câteva noțiuni care să vă ajute 

## Resurse utile - [referința](<https://sequelize.org/docs/v6/>) de Sequelize 

## Aveți timp să terminați până pe **19 ianuarie ora 23:59**

### Nu vă demotivați dacă nu apucați să faceți tot 🕥, trimiteți cât apucați!
Și nu uitați că puteți căuta oricând pe Google!!!
<br>

### Ca să vedem și noi ce ați lucrat nu uitați să dați push pe repo

# ✨Mult Succes✨

