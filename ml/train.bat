@echo off
rem Compile the Java code and train the Weka models (Random Forest + kNN).
rem Usage: train.bat [path\to\data.csv]     (default: data\messages.csv)
cd /d "%~dp0"
if not exist weka.jar (echo weka.jar is missing. See ML_README.md step 2. & exit /b 1)
where javac >nul 2>nul || (echo javac not found. Install a JDK ^(17 or newer^). See ML_README.md step 1. & exit /b 1)
set DATA=%1
if "%DATA%"=="" set DATA=data\messages.csv
if not exist "%DATA%" (echo %DATA% not found. See ML_README.md step 3. & exit /b 1)
if not exist out mkdir out
javac -encoding UTF-8 -cp weka.jar -d out src\*.java || exit /b 1
java -Xmx2g -Dfile.encoding=UTF-8 -cp "weka.jar;out" SidqTrain "%DATA%" model
