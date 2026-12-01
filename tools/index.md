---
title: Tools
description: Software, commands, utilities, and technical references for IT and cybersecurity.
permalink: /tools/
searchable: true
---
# 🧰 Tools

This directory provides informational references for software, utilities, and command-line tools. Each entry will explain purpose, features, common use cases, limitations, and documentation.

# 1. Network Discovery

Network discovery tools help identify hosts and services on networks during authorized assessment.

## 1. [Nmap]({{ '/tools/nmap/' | relative_url }})

**Purpose:** Network discovery and auditing of authorized hosts and services.

![Nmap](../assets/images/nmap.png)

# 2. Cryptography

Cryptography challenges involve decrypting encrypted messages, identifying encoding methods, and breaking weak encryption.

## 1. [CyberChef]({{ '/tools/cyberchef/' | relative_url }})
Good for beginners.

**Purpose:** Decodes, encodes, and decrypts data.

**Uses:** Base64, hexadecimal, XOR, ROT13, and encryption analysis.

**Website:** [https://gchq.github.io/CyberChef/](https://gchq.github.io/CyberChef)

![Cyberchef](../assets/images/cyberchef.png)

## 2. [John the Ripper]({{ '/tools/john-the-ripper/' | relative_url }})
Similar to Hashcat, but uses the CPU instead of the GPU.

**Purpose:** Password hash auditing and recovery.

**Uses:** Identifying weak passwords and testing password hashes in authorized CTF challenges.

**Website:** [https://www.openwall.com/john/](https://www.openwall.com/john/)

![JohnTheRipper](../assets/images/johntheripper.png)

## 3. [Hashcat]({{ '/tools/hashcat/' | relative_url }})
Uses the GPU as the workhorse to break hashes. You must know what type of hash was used, or the hash needs to be already solved and the password must be in the `rock.txt` file.

**Purpose:**

- **Security audits and penetration testing:** Helps defenders and testers find weak, reused, or easily guessed passwords before attackers exploit them.
- **Incident response and forensics:** Assists investigators in checking whether compromised accounts used weak or exposed credentials.
- **Malicious attacks:** Used by threat actors to crack stolen or captured password hashes.

**Uses:** Testing hash types and recovering weak passwords.

**Website:** [https://hashcat.net/hashcat/](https://hashcat.net/hashcat/)

![Hashcat](../assets/images/hashcat.png)

## 4. [OpenSSL]({{ '/tools/openssl/' | relative_url }})
Used for certificate analysis and network security.

**Purpose:** Securing network traffic, managing SSL/TLS certificates, and providing core encryption functionality.

**Uses:** Encryption, decryption, hashing, and certificate analysis.

**Website:** [https://www.openssl.org/](https://www.openssl.org/)

![Openssl](../assets/images/openssl.png)

# 3. Steganography

Steganography involves hiding secret messages or files inside images, audio, videos, and other media.

## 1. [Steghide]({{ '/tools/steghide/' | relative_url }})
Allows you to hide information in media files, as is often done in CTFs.

**Purpose:** Hides and extracts information from media files.

**Uses:** Finding hidden messages in JPEG and BMP images and WAV and AU audio files.

**Website:** [https://steghide.sourceforge.net/](https://steghide.sourceforge.net/)

![Steghide](../assets/images/steghide.png)

## 2. [StegSolve]({{ '/tools/stegsolve/' | relative_url }})
A browser-based tool where you can drag and drop an image.

**Purpose:** Analyzes images for hidden information.

**Uses:** Examining color channels, bit planes, and image layers.

**Website:** [https://github.com/zardus/ctf-tools](https://github.com/zardus/ctf-tools)

![Stegsolve](../assets/images/stegsolve.png)

## 3. [ExifTool]({{ '/tools/exiftool/' | relative_url }})
A browser-based tool that can also be installed and run through the command prompt.

**Purpose:** Reads and analyzes file metadata.

**Uses:** Finding hidden clues in image and document metadata.

**Website:** [https://exiftool.org/](https://exiftool.org/)

# 4. Reverse Engineering

Reverse engineering involves examining compiled programs to understand their code, behavior, and functionality without necessarily having the original source code.

## 1. [Ghidra]({{ '/tools/ghidra/' | relative_url }})

**Purpose:** Disassembles and decompiles programs.

**Uses:** Understanding program logic and identifying hidden flags.

**Website:** [https://ghidra-sre.org/](https://ghidra-sre.org/)

![Ghidra interface](../assets/images/ghidra.png)

## 2. [IDA Pro]({{ '/tools/ida-pro/' | relative_url }})
Not a free option, but for coding, it can connect to an AI like Claude and reverse engineer code faster than open-source code.

**Purpose:** Disassembler and reverse engineering tool.

**Uses:** Examining assembly instructions and program structure.

**Website:** [https://hex-rays.com/ida-pro/](https://hex-rays.com/ida-pro/)

![IDA Pro](../assets/images/idapro.png)

## 3. [Radare2]({{ '/tools/radare2/' | relative_url }})
Emulates code with ESIL, has an integrated debugger, runs through `sudo`, and can be used with Windows.

**Purpose:** Open-source reverse engineering framework.

**Uses:** Disassembly, debugging, and binary analysis.

**Website:** [https://rada.re/n/](https://rada.re/n/)

![Radare](../assets/images/radare.png)

# 5. Forensics

Digital forensics involves examining files, disk images, memory, network traffic, and other digital evidence to discover information.

## 1. [Autopsy]({{ '/tools/autopsy/' | relative_url }})
Used for hard drive investigations.

**Purpose:** Digital forensic investigation.

**Uses:** Recovering deleted files, examining disk images, and analyzing file systems.

**Website:** [https://www.autopsy.com/](https://www.autopsy.com/)

![Autopsy](../assets/images/autopsy.png)

## 2. [Wireshark]({{ '/tools/wireshark/' | relative_url }})
**Purpose:** Network traffic analysis.

**Uses:** Examining packet captures, protocols, and suspicious network activity.

**Website:** [https://www.wireshark.org/](https://www.wireshark.org/)

![Wireshark](../assets/images/wireshark.png)

## 3. [Volatility]({{ '/tools/volatility/' | relative_url }})
**Purpose:** Memory forensics framework.

**Uses:** Analyzing RAM dumps, running processes, and system activity.

**Website:** [https://volatilityfoundation.org/](https://volatilityfoundation.org/)

![Volatility](../assets/images/volatility.png)

## 4. [Foremost]({{ '/tools/foremost/' | relative_url }})
**Purpose:** File recovery and carving.

**Uses:** Recovering files from disk images based on file signatures.

**Website:** [https://github.com/korczis/foremost](https://github.com/korczis/foremost)

![Foremost](../assets/images/foremost.png)

# 6. Web Exploitation

Web exploitation challenges involve finding security weaknesses in websites, applications, databases, and web servers.

## 1. [Burp Suite]({{ '/tools/burp-suite/' | relative_url }})
**Purpose:** Web application security testing.

**Uses:** Inspecting HTTP requests, cookies, parameters, and application behavior.

**Website:** [https://portswigger.net/burp](https://portswigger.net/burp)

![Burp Suite](../assets/images/burpsuite.png)

## 2. [OWASP ZAP]({{ '/tools/owasp-zap/' | relative_url }})
**Purpose:** Web application security scanner.

**Uses:** Finding common web vulnerabilities and analyzing application traffic.

**Website:** [https://www.zaproxy.org/](https://www.zaproxy.org/)

![OWASP ZAP](../assets/images/owaspzap.png)

## 3. [SQLmap]({{ '/tools/sqlmap/' | relative_url }})
**Purpose:** SQL injection testing tool.

**Uses:** Identifying and testing SQL injection vulnerabilities in authorized environments.

**Website:** [https://sqlmap.org/](https://sqlmap.org/)

![SQLmap](../assets/images/sqlmap.png)

## 4. [Gobuster]({{ '/tools/gobuster/' | relative_url }})
**Purpose:** Directory and file discovery.

**Uses:** Finding hidden directories, files, and virtual hosts on web servers.

**Website:** [https://github.com/OJ/gobuster](https://github.com/OJ/gobuster)

![Gobuster](../assets/images/gobuster.png)
