---
title: Building a Ping-Pong Game with ROS 2 and Turtlesim
slug: building-ping-pong-game-with-ros2-turtlesim
date: 2023-07-21
updated: 2023-07-21
draft: false
excerpt: A hands-on ROS 2 project using Turtlesim to build a simple ping-pong game with a ball and two controllable player turtles.
tags: [ros, ros2, turtlesim, python, robotics]
---

Applying what you learn through hands-on projects is one of the best ways to solidify your understanding.

I decided to build a simple ping-pong game using the Turtlesim simulator and wanted to document the experience. The project is called **turtlesim-pingpong**.

[Turtlesim](https://docs.ros.org/en/rolling/p/turtlesim/) is a simulator designed to help beginners learn the basic concepts of ROS, including nodes, topics, services, publishers, and subscribers.

![Turtlesim ping-pong game](https://miro.medium.com/v2/resize\:fit:700/1*OjhVJaACVm-_lz1cmk45tg.gif)

## Ping-Pong

Ping-pong, also known as table tennis, typically involves two players trying to keep a ball on the table.

In our simulation, the players and the ball are represented by turtles inside Turtlesim.

## Prerequisites

A basic understanding of ROS 2 concepts is useful before starting:

* Nodes
* Messages
* Topics
* Publishers
* Subscribers
* Services

## How It Works

The project consists of three main nodes:

* A ball node
* A left player node
* A right player node

### 1. Initialization

When Turtlesim starts, it spawns `turtle1` by default.

We first remove this turtle using the `/kill` service and then spawn three new turtles representing the ball and the two players.

### 2. Node Interaction

The three nodes communicate through ROS 2 topics.

![Turtlesim ping-pong node interaction](https://miro.medium.com/v2/resize\:fit:700/0*Jd7SiR68xC9Sb28f)

### 3. Ball Node

The ball logic is implemented in `ball_node.py`.

The node is responsible for:

* Tracking the ball's position
* Detecting collisions with the walls
* Changing the ball's direction
* Detecting interactions with the player bats

### 4. Pong Nodes

There are two pong nodes representing the left and right players.

The turtles are controlled individually through their respective `/cmd_vel` topics.

For manual control, I used `rqt_robot_steering`.

### 5. Topic Communication

The ball node publishes its position through the `ball/pose` topic.

The left and right pong nodes subscribe to this topic to determine how they should interact with the ball.

The vertical movement of the bats is controlled by publishing velocity commands to:

```text
/left_pong/cmd_vel
/right_pong/cmd_vel
```

These commands can be generated using the `rqt_robot_steering` plugin.

## Let's Code It Up

### Create a Workspace

The first step for a ROS 2 project is to create a workspace to organize the codebase.

A workspace is simply a directory containing a `src` folder where the ROS packages live.

```bash
mkdir -p turtlesim-ping-pong/src
```

### Create a ROS 2 Package

ROS 2 supports both Python and C++ packages.

For this project, we will use Python because it keeps the implementation relatively simple.

Create the package:

```bash
cd turtlesim-ping-pong/src

ros2 pkg create --build-type ament_python turtlesim_pingpong
```

### Write the Nodes

The main nodes for this project are the ball and player controllers.

Create separate files for each node inside:

```text
turtlesim-ping-pong/
└── src/
    └── turtlesim_pingpong/
        └── turtlesim_pingpong/
```

The files are:

```text
ball_node.py
pong_node.py
```

The complete source code is available in my [GitHub repository](https://github.com/lonebots).

### Register the Entry Points

The ROS 2 entry points for the nodes need to be configured in the package configuration.

The relevant files are:

* `package.xml`
* `setup.py`

The entry points should expose the Python nodes so that they can be launched using ROS 2 commands.

### Create the Launch File

Launch files allow us to start multiple ROS 2 nodes and their dependencies with a single command.

Create a `launch` directory inside the package:

```bash
mkdir launch
```

Then create:

```text
turtlesim_pingpong.launch.py
```

inside the `launch` directory.

The launch file can then start Turtlesim together with the ball and player nodes.

## Build and Launch the Project

From the root of the workspace, build the package:

```bash
colcon build
```

The build process creates three additional directories:

```text
build/
install/
log/
```

Source the generated environment:

```bash
source install/setup.bash
```

This makes the newly built ROS 2 packages available in the current environment.

Launch the project:

```bash
ros2 launch turtlesim_pingpong turtlesim_pingpong.launch.py
```

## Controlling the Players

To manually control the turtles, install the `rqt_robot_steering` plugin if it is not already installed:

```bash
sudo apt-get install ros-humble-rqt-robot-steering
```

Launch `rqt`:

```bash
rqt
```

Open the **rqt_robot_steering** plugin.

For the right player, set the topic to:

```text
/right_pong_node/cmd_vel
```

Open a separate `rqt` window for the left player and configure it with the corresponding command velocity topic.

You can now control both player turtles independently while the ball moves between them.

## Conclusion

This project was a simple way to apply some of the fundamental ROS 2 concepts in a single system.

We created multiple nodes, used topics for communication, controlled turtles through velocity commands, and combined everything through a ROS 2 launch file.

The project also demonstrates how a relatively simple simulation can be used to understand the building blocks of larger robotic systems.
