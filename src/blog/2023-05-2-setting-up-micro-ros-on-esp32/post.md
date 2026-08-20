---
title: Setting Up micro-ROS on ESP32
slug: setting-up-micro-ros-on-esp32
date: 2023-05-22
updated: 2023-05-22
draft: false
excerpt: A practical guide to setting up micro-ROS on an ESP32, connecting it to ROS 2, and testing communication through a micro-ROS agent.
tags: [ros, ros2, micro-ros, esp32, robotics]
---

Let's get the job done.

Setting up micro-ROS on a resource-constrained edge computing system like the ESP32 was a tedious process for me, which made me think of writing this guide to make it easier for others.

In this article, we will cover the basics of ROS 2 and micro-ROS, set up the required tools, flash a micro-ROS application onto an ESP32, and test communication with a ROS 2 system.

## What is ROS 2?

**ROS (Robot Operating System)**, and its newer version **ROS 2**, is an open-source framework that simplifies the process of building robotic systems.

It provides libraries, packages, tools, and message-passing mechanisms that act as an abstraction layer over the underlying operating system and hardware.

## What is micro-ROS?

Simulation is an important part of robotics development, but eventually we need to connect real-world sensors and actuators to our robotic systems.

This is where micro-ROS comes in.

Most microcontrollers and edge-computing systems are highly resource-constrained. We therefore need a lightweight framework that can bridge the gap between resource-constrained microcontrollers and more capable computing systems running ROS 2.

**micro-ROS** is a lightweight ROS 2 client implementation designed to run on microcontrollers, typically over an RTOS (Real-Time Operating System).

It brings many of the core ROS 2 concepts to microcontrollers and makes it easier to integrate them into larger robotic systems.

Now, let's get into the installation.

## Installation

### 1. ROS 2 Humble Installation

ROS 2 Humble has extensive documentation that walks through the installation process step by step.

You can follow the official [ROS 2 Humble installation documentation](https://docs.ros.org/en/humble/Installation.html).

For this setup, I am using **Ubuntu 22.04 LTS**.

Once ROS 2 is installed, it is worth trying some of the examples to become familiar with basic ROS 2 concepts.

### 2. ESP-IDF Installation

ESP-IDF is the official development framework for ESP32 and ESP32-S series SoCs.

The installation is straightforward. Follow the official [ESP-IDF documentation](https://docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/).

ESP-IDF can also be installed through the [VS Code extension](https://marketplace.visualstudio.com/items?itemName=espressif.esp-idf-extension), which is a convenient option.

### 3. micro-ROS Installation

#### Build System Installation

The micro-ROS build system can be installed using the following steps.

```bash
# Source the ROS 2 installation
source /opt/ros/$ROS_DISTRO/setup.bash

# Create a workspace and download the micro-ROS tools
mkdir microros_ws
cd microros_ws
git clone -b $ROS_DISTRO https://github.com/micro-ROS/micro_ros_setup.git src/micro_ros_setup

# Update dependencies using rosdep
sudo apt update && rosdep update
rosdep install --from-path src --ignore-src -y

# Install pip
sudo apt-get install python3-pip

# Build micro-ROS tools and source them
colcon build
source install/local_setup.bash
```

#### Creating a Firmware Workspace

We need to create a firmware workspace before building the micro-ROS firmware.

The `micro_ros_setup` package installed in the previous step provides a command for creating it.

Running the following command automatically creates a `firmware` directory inside the `microros_ws` workspace.

```bash
# Create firmware workspace
ros2 run micro_ros_setup create_firmware_ws.sh freertos esp32
```

micro-ROS supports multiple RTOS options, including **NuttX, FreeRTOS, and Zephyr**. The appropriate option depends on the hardware and requirements of the project.

#### Configure Firmware

Next, configure the firmware we just created.

```bash
# Configure firmware
ros2 run micro_ros_setup configure_firmware.sh [APP] [OPTIONS]
```

For this example, we will use the precompiled `ping_pong` application.

The configuration command supports options such as:

* `--transport` or `-t`: Transport type such as `udp`, `serial`, or a hardware-specific transport.
* `--dev` or `-d`: Agent device descriptor for serial-like transports.
* `--ip` or `-i`: Agent IP address for network-based transports.
* `--port` or `-p`: Agent port for network-based transports.

For our setup, we will use the `ping_pong` application with serial transport.

```bash
# Configure ping_pong app with serial transport
ros2 run micro_ros_setup configure_firmware.sh ping_pong --transport serial
```

You can find the complete `ping_pong` application [here](https://github.com/micro-ROS/freertos_apps/tree/foxy/apps/ping_pong).

> **Note:** When using `udp` as the transport, the build step may produce an error. See this [micro-ROS issue](https://github.com/micro-ROS/micro_ros_setup/issues/580) for the workaround. Wi-Fi connectivity can also be configured through `menuconfig`.

#### Build Firmware

Build the configured firmware using:

```bash
ros2 run micro_ros_setup build_firmware.sh
```

The build process may take some time.

Once the build completes successfully and you see the application build reaching 100%, you can proceed to flashing.

#### Flash Firmware

Connect the ESP32 to the host machine and run:

```bash
ros2 run micro_ros_setup flash_firmware.sh
```

The firmware should now be flashed onto the ESP32.

### 4. Setting Up the micro-ROS Agent

The `ping_pong` application is now running on the ESP32, but it needs a micro-ROS agent to communicate with the rest of the ROS 2 system.

The agent acts as the bridge between the microcontroller and the ROS 2 environment running on the host machine.

Create and build the agent workspace:

```bash
# Create micro-ROS Agent workspace
ros2 run micro_ros_setup create_agent_ws.sh

# Build the agent
ros2 run micro_ros_setup build_agent.sh

# Source the workspace
source install/local_setup.bash
```

Run the micro-ROS agent:

```bash
ros2 run micro_ros_agent micro_ros_agent serial --dev [device]
```

Here, `[device]` is the serial port to which the ESP32 is connected.

For example:

```text
/dev/ttyUSB0
```

The exact command may differ depending on the transport selected during firmware configuration.

## Testing the micro-ROS Application

You may need to press the **EN** button on the ESP32 to reset the board. Disconnecting and reconnecting the board can also help establish the connection.

Open a new terminal and source ROS 2:

```bash
source /opt/ros/$ROS_DISTRO/setup.bash
```

You should now see the micro-ROS topics `/microROS/ping` and `/microROS/pong`.

### Subscribe to the Ping Topic

Run:

```bash
# Subscribe to micro-ROS ping topic
ros2 topic echo /microROS/ping
```

You should see messages published by the ping-pong node every five seconds:

```text
user@user:~$ ros2 topic echo /microROS/ping
stamp:
  sec: 20
  nanosec: 867000000
frame_id: '1344887256_1085377743'
---
stamp:
  sec: 25
  nanosec: 942000000
frame_id: '730417256_1085377743'
---
```

The changing timestamps and `frame_id` values indicate that the ESP32 is publishing messages successfully.

### Subscribe to the Pong Topic

The `pong` topic responds when a message is sent to the `ping` topic.

Open another terminal and subscribe to the pong topic:

```bash
# Subscribe to micro-ROS pong topic
ros2 topic echo /microROS/pong
```

Now we can manually publish a fake ping message and observe how the system responds.

### Send a Fake Ping

Run:

```bash
# Send a fake ping
ros2 topic pub --once /microROS/ping std_msgs/msg/Header '{frame_id: "fake_ping"}'
```

The message should appear in the terminal subscribed to `/microROS/ping`, alongside the regular messages published by the ESP32.

```text
user@user:~$ ros2 topic echo /microROS/ping
stamp:
  sec: 0
  nanosec: 0
frame_id: fake_ping
---
stamp:
  sec: 305
  nanosec: 973000000
frame_id: '451230256_1085377743'
---
stamp:
  sec: 310
  nanosec: 957000000
frame_id: '2084670932_1085377743'
---
```

The `pong` subscriber should also receive the fake ping:

```text
user@user:~$ ros2 topic echo /microROS/pong
stamp:
  sec: 0
  nanosec: 0
frame_id: fake_ping
---
```

This confirms that the ESP32 micro-ROS application is communicating with the ROS 2 system through the micro-ROS agent.

## TL;DR

We set up a micro-ROS workspace, built and flashed the `ping_pong` application onto an ESP32, connected it to a ROS 2 system through a micro-ROS agent, and tested communication using ROS 2 topics.

The important pieces are:

* **ROS 2** — The main robotics framework running on the host system.
* **micro-ROS** — The ROS 2 client framework running on the microcontroller.
* **micro-ROS Agent** — The bridge connecting the microcontroller to the ROS 2 system.
* **ESP32** — The resource-constrained microcontroller running the application.
