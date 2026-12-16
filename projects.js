// Each entry appears on the Work page. A study adds a detail page at project.html?p=<slug>.
// The homepage lists featured entries below its four main project links.
const PROJECTS = [
  {
    slug: 'cms-l1-trigger',
    title: 'An FPGA data path for a CMS trigger prototype',
    org: 'CERN openlab · CMS DAQ',
    role: 'FPGA Engineer',
    years: '2026',
    tech: ['Versal', 'AI Engine', 'AXI4-Stream', 'VHDL', 'Python'],
    links: [{ label: 'How I measured latency', href: 'note-versal-latency.html' }],
    summary: 'I built the FPGA logic that feeds a transformer on a Versal evaluation board. I measured 34.02 µs from the first input word to the first output word.',
    study: {
      problem:
        'The CMS team was studying transformer-based anomaly detection for the Level-1 trigger. Fabian Helmberger developed the transformer. My job was to get data into and out of the AI Engine array and measure how long the whole path took.',
      constraints: [
        'Each of the four attention heads needs the same input three times. The residual connection needs another copy.',
        'The memory interface and the AI Engine inputs run at different clock speeds. The stream also loses its end-of-frame marker along the way.'
      ],
      build: [
        'I broadcast a single DMA read to 13 independent FIFOs. Each input can accept a word at a different time. The broadcast moves on once all 13 have accepted it.',
        'I wrote a dual-clock FIFO that transfers complete blocks and reconstructs the AXI4-Stream TLAST signal from the block length.',
        'I added hardware probes on either side of the data path. They send timestamps on a separate stream so a full measurement buffer can’t stall the transformer.',
        'I wrote Python scripts to generate the RTL parameters, Vitis connections and host configuration from one build.toml file.'
      ],
      specs: [
        ['Board', 'AMD Versal AI Edge VEK280 (VE2802)'],
        ['Clocks', '360 MHz (PL), 400 MHz (PLIO)'],
        ['Input matrix', '32 tokens × 32 features'],
        ['Transformer interfaces', '13 inputs, 1 output']
      ],
      figures: [
        { diagram: 'cms-datapath', caption: 'Probes A and B share a clock. The interval includes the FIFOs, both clock crossings and the transformer.' },
        { diagram: 'cms-latency', caption: 'The first output word arrived 0.42 µs later on the VEK280 than in Vitis hardware emulation.' }
      ],
      outcome:
        'I tested the data path with a pass-through kernel, then ran the transformer without changing the surrounding logic. I measured 34.02 µs across the full data path on the board and 33.60 µs in hardware emulation. That’s a 1.25% difference for this configuration.',
      limits:
        'This prototype exceeded the 12.5 µs budget for the entire Phase-2 Level-1 trigger. The measurement covers one path on an evaluation board and excludes the rest of the trigger chain.'
    }
  },
  {
    slug: 'astra-cgra',
    title: 'HELIOS tools for the ASTRA reconfigurable array',
    org: 'EPFL ESL / SEAMS',
    role: 'Research Assistant',
    years: '2026',
    tech: ['MLIR', 'Python', 'ILP', 'CGRA'],
    links: [
      { label: 'EPFL project overview and video', href: 'https://www.epfl.ch/labs/esl/a-dreamy-solution-for-the-square-kilometer-array/' },
      { label: 'Compigra on GitHub', href: 'https://github.com/esl-epfl/Compigra' }
    ],
    summary: 'I worked on the compiler, IDE and command-line tools for ASTRA. The lab is studying how to use this architecture for radio imaging at the Square Kilometre Array.',
    study: {
      problem:
        'ASTRA uses coarse-grained reconfigurable arrays (CGRAs). If we change the size of an array or the connections between processing elements, can we still run the same kernel efficiently? To compare designs, we need to map the kernel onto each one and see what schedule the compiler can find.',
      build: [
        'I contributed to Compigra, the lab’s MLIR-based compiler. It maps operations onto processing elements, routes data between them and schedules loop iterations.',
        'I built an IDE and command-line tools for compiling kernels, inspecting the mapping and checking the results.',
        'I wrote astrapy, a Python library for running the same experiment across a range of array configurations.'
      ],
      figures: [
        { diagram: 'astra-toolchain', caption: 'The mapper reports whether the kernel fits, how often it can start a new iteration and how much of the array it uses.' }
      ],
      outcome:
        'With astrapy I can vary the array size and interconnect in a script and compare the resulting schedules. I presented our work on CGRA programmability and energy efficiency at SwissChips 2026.'
    }
  },
  {
    slug: 'spacelocker-payload',
    title: 'Satellite payload electronics and flight software',
    org: 'SpaceLocker, Toulouse',
    role: 'Embedded Systems Engineer',
    years: '2025–2026',
    tech: ['ECSS', 'C', 'Rust', 'KiCad', 'TVAC'],
    links: [{ label: 'KiCad reliability calculator', href: 'project.html?p=kicad-reliability' }],
    summary: 'I designed and tested payload electronics, wrote flight software in C and Rust and built a separate board that can put the payload into safe mode if the processor fails to start.',
    study: {
      problem:
        'If the payload processor never boots, it can’t send telemetry or run recovery code. We needed a way to control power before the first ground contact, even with the processor offline.',
      build: [
        'I designed, assembled and tested the power conditioning, data handling and watchdog circuits.',
        'On the safety board, I used discrete logic to combine health signals and drive a latch connected to the power switch.',
        'I wrote flight software for communications, diagnostics and telemetry.',
        'I built a KiCad tool to update the reliability estimates as the schematic changed and used it to prepare the review documents.'
      ],
      figures: [
        { diagram: 'safing-chain', caption: 'The lower circuit can control the power switch independently of the payload processor.' }
      ],
      outcome:
        'I presented the electronics at ESA’s preliminary and critical design reviews and addressed the panel’s feedback. The design passed both reviews, and the hardware passed thermal vacuum, vibration and shock qualification tests.'
    }
  },
  {
    slug: 'avionics-comms-stack',
    title: 'Switching the rover from SPI to UART during a run',
    org: 'EPFL Xplore',
    role: 'Lead System Engineer',
    years: '2024–2025',
    tech: ['C++', 'STM32', 'ESP32', 'SPI', 'UART', 'CRC16'],
    repo: 'https://github.com/Eliot-Abramo/Avionics-Communication-Stack',
    links: [{ label: 'ROS 2 bridge', href: 'project.html?p=nexus' }],
    summary: 'I led the rover electronics and embedded systems team and wrote the communications code that switches to UART if the SPI link stops responding.',
    study: {
      problem:
        'We wanted to recover from a lost link without rebooting the boards or asking every subsystem team to write its own recovery code. The parser also had to run in an interrupt handler with a fixed amount of memory.',
      build: [
        'I used the same frame format and CRC check on both links. The parser drops a frame if the check fails.',
        'I put the switch between SPI and UART below the packet parser. The application keeps calling the same functions whichever link is active.',
        'I used statically allocated circular buffers so the interrupt handler could process incoming bytes without allocating or copying packets.'
      ],
      specs: [
        ['SPI clock', '8 MHz'],
        ['UART rate', '115,200 baud'],
        ['SPI buffers', '256 and 512 bytes'],
        ['UART buffer', '256 bytes']
      ],
      figures: [
        { diagram: 'avionics-failover', caption: 'Both links carry the same frames. UART is slower, so the available bandwidth drops after a switch.' },
        { src: 'img/project2.png', caption: 'How the two protocol handlers connect to the router and ground station.' }
      ],
      outcome:
        'We used this as the main link between avionics boards at the 2025 European Rover Challenge. EPFL Xplore won first place overall.'
    }
  },
  {
    slug: 'astrorapide',
    title: 'Astrorapide, a radio astronomy pipeline on a Zynq FPGA',
    org: 'EPFL · EcoCloud / LASTRO',
    years: '2024',
    featured: true,
    tech: ['C++', 'Vitis HLS', 'Zynq-7020', 'PYNQ'],
    repo: 'https://github.com/Eliot-Abramo/Astrorapide',
    summary: 'I used an FPGA to compute Fourier transforms on recordings from EPFL’s VEGA telescope and an ARM processor to estimate radial velocities from the hydrogen line.',
    study: {
      problem:
        'The hydrogen line shifts in frequency as the source moves towards or away from us. To estimate that shift, I needed to pick out peaks in a noisy spectrum. Longer Fourier transforms give finer frequency resolution, but take more memory on the FPGA.',
      build: [
        'I compared ten analysis configurations with FFT sizes from 1,024 to 524,288 samples. I recorded runtime and board energy and compared the spectra with the supplied reference data.',
        'For the final design I implemented a pipelined 4,096-point FFT in Vitis HLS. The ARM application sends batches of windowed samples to the FPGA through shared memory.',
        'The ARM then averages, smooths and calibrates the spectra, finds candidate peaks and converts their frequency offsets to radial velocities.'
      ],
      specs: [
        ['Board', 'PYNQ-Z2 (Zynq-7020)'],
        ['Hydrogen rest frequency', '1,420.40575 MHz'],
        ['Final FFT size', '4,096 samples']
      ],
      figures: [
        { src: 'img/galaxy-detect.png', caption: 'The application and drivers used to compare software and FPGA implementations.' }
      ],
      outcome:
        'The repository includes the PYNQ overlay, the earlier designs and the measurements I used to compare them. The velocity estimates depend on the calibration of the recordings.'
    }
  },
  {
    slug: 'analog-activations',
    title: 'Microwave and optical experiments for analog neural networks',
    org: 'Laboratory of Wave Engineering, EPFL',
    role: 'Research Assistant',
    years: '2024–2025',
    featured: true,
    tech: ['CST Studio', 'VNA', 'PIN diodes', 'Optics', 'Python'],
    links: [{ label: 'Read the thesis (PDF)', href: 'THESIS_ABRAMO.pdf' }],
    summary: 'I built a tunable microwave metasurface and measured how the reflected signal changed when I switched the diodes. I also tested whether an optical setup could approximate the GELU activation function.',
    study: {
      problem:
        'Could a physical system produce the nonlinear response a neural network needs? I explored two approaches at EPFL under Prof. Romain Fleury.',
      build: [
        'For the microwave experiment, I simulated coupled resonators in CST, built a metasurface controlled by PIN diodes and mounted it in a microwave cavity.',
        'I swept the frequency from 2.4 to 2.6 GHz with a vector network analyser. I compared two settings, all diodes on and all diodes off.',
        'For the optical experiment, I lit different pixels on an LED matrix and measured the output intensity through a series of lenses.'
      ],
      figures: [
        { src: 'img/project5.png', caption: 'The resonator array and the equipment I used for the microwave and optical experiments.' }
      ],
      outcome:
        'I measured a phase difference of 189.74° between the two diode states at 2.4627 GHz. The simulated operating frequency was 2.437 GHz. Even a 1 mm change in the front plate position had a noticeable effect on the measurement.',
      limits:
        'The optical response was nonlinear, but it didn’t look like GELU. When I modelled the lenses, I found that the setup magnified the input angles. That could explain the distortion I saw in the intensity profiles.',
      outcomeLabel: 'Microwave results',
      limitsLabel: 'Optical results'
    }
  },
  {
    slug: 'polaris-nova',
    title: 'POLARIS and NOVA',
    org: 'Personal project',
    years: '2026',
    status: 'In development',
    tech: ['Zynq UltraScale+', 'VHDL'],
    summary: 'I’m working on a multi-FPGA design for satellite payloads. POLARIS routes data between devices and NOVA processes it.'
  },
  {
    slug: 'nexus',
    title: 'Nexus, a ROS 2 bridge for rover avionics',
    org: 'EPFL Xplore',
    years: '2024–2025',
    tech: ['C++', 'ROS 2', 'ESP32', 'CRC16'],
    repo: 'https://github.com/Eliot-Abramo/Nexus',
    summary: 'I wrote the bridge that sent commands to the rover’s microcontrollers and returned live telemetry to the operator station at the 2025 European Rover Challenge.',
    study: {
      problem:
        'The microcontrollers exchanged binary packets over a serial link. The Linux computer used typed ROS 2 messages. We needed to translate between the two while commands and telemetry were flowing in both directions.',
      build: [
        'I used two sync bytes, a 16-bit length and a message ID to frame each packet. The receiver checks the CRC before handing the packet to a handler.',
        'I mapped message IDs to typed handlers on both ends and used fixed-size buffers on the ESP32.',
        'On the Linux side I wrote ROS 2 nodes that publish the decoded telemetry to the appropriate topics.'
      ],
      specs: [
        ['Sync bytes', '0xA5 0x5A'],
        ['Length', '16-bit little-endian'],
        ['Integrity check', 'CRC16'],
        ['Links', 'UART at 115,200 baud or SPI']
      ],
      figures: [
        { src: 'img/project1.png', caption: 'The Raspberry Pi 5 receives telemetry from the ESP32 over UART and forwards it to the ground station over Ethernet.' }
      ]
    }
  },
  {
    slug: 'kicad-reliability',
    title: 'A reliability calculator for KiCad',
    org: 'SpaceLocker · KiCad plugin',
    years: '2025–2026',
    featured: true,
    tech: ['Python', 'KiCad', 'IEC TR 62380'],
    repo: 'https://github.com/Eliot-Abramo/Kicad-Space-Reliability',
    summary: 'I wrote a KiCad plugin at SpaceLocker to see which components contributed most to a board’s estimated failure rate.',
    study: {
      problem:
        'Every time I changed a part on the schematic, the reliability spreadsheet needed updating too. I wanted to compare parts while I was still choosing them and keep a record of the assumptions for design reviews.',
      build: [
        'The plugin reads the schematic and uses component stress models based on IEC TR 62380 to estimate failure rates.',
        'It combines those estimates according to the system block diagram and propagates the uncertainty in the inputs.',
        'A sensitivity report ranks the components by their contribution to the result.'
      ],
      outcome:
        'I used the reports in design reviews. They let me trace a system estimate back to a part on the schematic and check the operating conditions I’d assumed for it.'
    }
  },
  {
    slug: 'l3-compiler',
    title: 'Kiln, a compiler and garbage collector for L₃',
    org: 'EPFL · Compiler construction',
    years: '2026',
    featured: true,
    tech: ['Scala', 'C17', 'CPS', 'Garbage collection'],
    repo: 'https://github.com/Eliot-Abramo/Kiln',
    summary: 'I implemented several passes of a compiler for L₃, a small functional language, and wrote a mark-and-sweep garbage collector for its virtual machine.',
    study: {
      problem:
        'EPFL supplied the parser, reference interpreters, register allocator, assembly tools and virtual machine. My part was to translate functions and control flow into a form the machine could execute and reclaim heap memory when the program stopped using it.',
      build: [
        'In Scala, I translated the program into continuation-passing style (CPS), which makes the next step after each function call explicit.',
        'I implemented tagged values and closure conversion. When the compiler knows which function it’s calling, it can pass captured values directly. Indirect calls use a closure.',
        'I added constant folding, dead-code elimination and common-subexpression elimination. I limited inlining to keep the generated code from growing too much.',
        'In C, I wrote a non-moving collector. It traces live objects from the VM registers and merges adjacent free blocks during the sweep.'
      ],
      specs: [
        ['Target', '32-bit register VM'],
        ['Inlining limit', '8 rounds, up to 1.5× the initial reduced tree size'],
        ['Heap', '32 free lists grouped by block size']
      ],
      figures: [
        { diagram: 'l3-pipeline', caption: 'The compiler optimises the program before and after lowering values and closures. The collector runs inside the C virtual machine.' }
      ],
      outcome:
        'All 248 compiler checks and 43 standalone VM tests passed locally in September 2026. I also ran the VM tests with AddressSanitizer and UndefinedBehaviorSanitizer. The test programs included N-queens, big-integer factorial and two maze generators.'
    }
  },
  {
    slug: 'kicad-multi-pcb',
    title: 'Managing several PCBs from one KiCad schematic',
    org: 'Open source · KiCad plugin',
    years: '2026',
    tech: ['Python', 'KiCad 10', 'pcbnew API'],
    repo: 'https://github.com/Eliot-Abramo/Kicad-Multi-PCB',
    summary: 'I wrote a plugin that assigns components to boards by schematic sheet. You can search for a reference like R42 and jump straight to its footprint on the right board.',
    study: {
      problem:
        'If the power supply and controller are on separate PCBs, I still want one schematic and one bill of materials. I also want to update the power board without changing the controller layout.',
      build: [
        'I used sheet paths to decide which components belong to each board and added ports for connections between boards.',
        'The search tool looks up a component’s sheet, board and footprint, then opens the board and zooms in on the part.',
        'I exposed the same lookup through the multiboard command-line tool so it can run in CI without opening KiCad.'
      ]
    }
  },
  {
    slug: 'kicad-thermal',
    title: 'Thermal analysis of PCBs in vacuum',
    org: 'Open source · TVAC Thermal Analyzer',
    years: '2026',
    tech: ['Python', 'C', 'KiCad', 'SciPy', 'PyQt5'],
    repo: 'https://github.com/Eliot-Abramo/Kicad-Thermal-Analysis',
    summary: 'I built a standalone tool that reads KiCad board files and estimates temperatures in vacuum. It overlays the results on the layout.',
    study: {
      problem:
        'I wanted to see how a board might behave in a thermal vacuum chamber. In particular, how much would the hottest component cool down if I moved a mounting point or added a heatsink?',
      build: [
        'The model accounts for conduction through the board and its mounts, as well as radiation to the surroundings. I modelled conduction along the copper layers separately from conduction through the board.',
        'You can set component power, draw heatsinks and assign temperatures to the mounting points.',
        'I implemented steady-state and transient solvers with a C backend and a SciPy fallback.'
      ],
      outcome:
        'The temperature map lets me compare layouts under the same assumptions. To check the absolute temperatures, I’d need chamber measurements for the board and mounting setup being modelled.'
    }
  },
  {
    slug: 'neural-stim-array',
    title: 'A 96-channel electrode switching board',
    org: 'Personal project',
    years: '',
    tech: ['ESP32-S3', 'Analog switches', 'SPI'],
    summary: 'I designed a switching board that lets an ESP32-S3 select among 96 electrode channels over a single SPI bus.',
    study: {
      problem:
        'I wanted to select an electrode without running a separate control line from the microcontroller to every switch. The controller and electrode circuits also needed separate grounds.',
      build: [
        'I used a 12-device SPI daisy chain for channel selection and GPIO expanders for the slower control signals.',
        'The design uses ADG1234 and ADG1414 analog switches, with ISO1644 isolators on the control interface.'
      ],
      limits: 'This personal project covers the switching circuit only. Clinical testing and safety validation are outside its scope.'
    }
  },
  {
    slug: 'roco-messagebus',
    title: 'RoCo, a shared messaging library for the rover',
    org: 'EPFL Xplore',
    years: '2023–2024',
    tech: ['C++', 'CAN', 'Embedded systems'],
    repo: 'https://github.com/Eliot-Abramo/BRoCo',
    summary: 'I wrote a C++ library so the rover teams could share packet definitions and send messages over CAN using the same interface.',
    study: {
      problem:
        'Each subsystem ran on different hardware. If two teams changed their copies of a packet definition independently, the boards could disagree about how to read a message.',
      build: [
        'I kept packet definitions and protocol versions in a shared library with one public header, RoCo.h.',
        'Modules publish messages and subscribe to the ones they need. I put the IOBus and NetworkBus implementations behind the same interface.'
      ],
      figures: [
        { src: 'img/Broco.png', caption: 'The MessageBus connects application modules to the local I/O and network interfaces.' }
      ]
    }
  },
  {
    slug: 'fpga-cnn-accel',
    title: 'A 3×3 convolution accelerator on Zynq',
    org: 'EPFL',
    years: '2024',
    tech: ['Vitis HLS', 'C++', 'Zynq-7020', 'AXI'],
    repo: 'https://github.com/Eliot-Abramo/FPGA_CNN_Accel',
    summary: 'I used three line buffers and cached filter coefficients to reuse pixels across overlapping convolution windows. The inner loop starts a new iteration every clock cycle.',
    study: {
      problem:
        'Two adjacent 3×3 windows share six pixels. Reading the full window from external memory each time would mean fetching most of those pixels again.',
      build: [
        'I buffered three rows on the FPGA and kept four sets of filter coefficients in block RAM. Partitioning the coefficient storage lets all four filters read in parallel.',
        'I used 16-bit fixed-point arithmetic to fit the DSP48 multipliers and pipelined the inner loop.',
        'I connected the accelerator to the Linux application on the ARM cores through a burst-capable AXI master interface.'
      ],
      specs: [
        ['Board', 'PYNQ-Z2 (Zynq-7020)'],
        ['Inner loop initiation interval', '1 cycle'],
        ['Numeric format', 'ap_fixed<16,4>'],
        ['AXI burst length', '256 beats'],
        ['Parallel filters', '4']
      ],
      figures: [
        { src: 'img/cnn_accel.png', caption: 'The accelerator reads coefficients and pixels in bursts and writes the output feature map back to memory.' }
      ]
    }
  },
  {
    slug: 'fractal-pong',
    title: 'Pong with a Mandelbrot background in VHDL',
    org: 'EPFL',
    years: '2024',
    tech: ['VHDL', 'PYNQ-Z2', 'Fixed-point', 'BRAM'],
    repo: 'https://github.com/Eliot-Abramo/Best_DSD_Team',
    summary: 'The FPGA draws a Mandelbrot set behind a game of Pong. Both the game logic and the fractal generator run in VHDL on a PYNQ-Z2.',
    study: {
      problem:
        'The display needs a steady stream of pixels while the fractal generator is still calculating the next image. The two circuits also run on different clocks.',
      build: [
        'A pipelined fixed-point circuit computes up to 255 iterations per pixel. VHDL generics set the coordinate precision and screen size.',
        'A dual-port block RAM lets the generator write pixels while the display reads them on its own clock.',
        'A state machine handles collisions, computer-controlled paddles and obstacles. The testbenches cover the game logic, the fractal generator and the clock crossing.'
      ],
      figures: [
        { src: 'img/pong.png', caption: 'The Mandelbrot background generated by the FPGA.' }
      ]
    }
  },
  {
    slug: 'atmega128-alarm',
    title: 'An alarm clock, timer and sprinkler controller in AVR assembly',
    org: 'EPFL',
    years: '2023',
    tech: ['AVR assembly', 'ATmega128', 'I²C'],
    repo: 'https://github.com/Eliot-Abramo/microcontrolleur',
    summary: 'I programmed an ATmega128 to manage alarms, run a countdown and control a sprinkler valve while keeping the keypad and display responsive.',
    study: {
      problem:
        'The countdown needed millisecond resolution. Polling the keypad or waiting for the display to refresh in a timing loop would make the interval depend on what the user was doing.',
      build: [
        'I used Timer0 in clear-on-compare mode for the countdown and an external interrupt for button input.',
        'A separate I²C real-time clock keeps the time across resets.',
        'I drove the buzzer from the OC2 output and controlled the solenoid valve through Port D.'
      ],
      figures: [
        { src: 'img/project4.png', caption: 'The ATmega128 development board and LCD during testing.' }
      ]
    }
  },
  {
    slug: 'bbb-image-forge',
    title: 'BBB Image Forge',
    org: 'Personal project',
    years: '2026',
    tech: ['Python', 'Linux', 'BeagleBone'],
    repo: 'https://github.com/Eliot-Abramo/BBB-Image-Flasher',
    summary: 'A local web interface for building BeagleBone Black images from saved profiles. It builds on Linux or WSL and writes SD cards on Linux or Windows.'
  }
];
