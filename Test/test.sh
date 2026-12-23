#!/bin/sh
result=$(npx vitest run --reporter=./src/FailCountReporter.ts)


echo $result;

if result="0" ; then
    echo "bork"
else
    echo "har"
fi