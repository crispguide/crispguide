---
layout: post
title: "Multithreading in Java"
date: 2025-09-25 10:00:00 +0530
categories: programming
tags: [java, multithreading, concurrency]
description: "A beginner-friendly guide to Java multithreading"
permalink: /programming/multithreading-in-java/
---

## Introduction

Multithreading lets Java run multiple threads concurrently.

Here’s a simple example:

```java
public class HelloThread extends Thread {
    public void run() {
        System.out.println("Hello from " + Thread.currentThread().getName());
    }

    public static void main(String[] args) {
        Thread t1 = new HelloThread();
        Thread t2 = new HelloThread();
        t1.start();
        t2.start();
    }
}
```
