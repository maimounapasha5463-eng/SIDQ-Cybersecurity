#!/bin/sh
# Same as train.bat for macOS/Linux. Usage: ./train.sh [data.csv]
cd "$(dirname "$0")" || exit 1
[ -f weka.jar ] || { echo "weka.jar is missing. See ML_README.md"; exit 1; }
DATA=${1:-data/messages.csv}
mkdir -p out && javac -encoding UTF-8 -cp weka.jar -d out src/*.java && java -Xmx2g -Dfile.encoding=UTF-8 -cp "weka.jar:out" SidqTrain "$DATA" model
