# Topic 101: System Architecture / Kiến trúc hệ thống

LPIC-1 (101) v5.0 · Objectives 101.1, 101.2, 101.3

---

# 101.1 Determine and configure hardware settings / Xác định và cấu hình phần cứng (weight 2)

## 1. Key knowledge / Kiến thức chính

- $\color{RoyalBlue}{\text{Enable and disable integrated peripherals.}}$<br>$\color{#374151}{\text{Bật/tắt thiết bị ngoại vi tích hợp.}}$
- $\color{RoyalBlue}{\text{Differentiate between the types of mass storage devices.}}$<br>$\color{#374151}{\text{Phân biệt các loại thiết bị lưu trữ.}}$
- $\color{RoyalBlue}{\text{Determine hardware resources for devices.}}$<br>$\color{#374151}{\text{Xác định tài nguyên phần cứng của thiết bị.}}$
- $\color{RoyalBlue}{\text{Tools to list hardware information (}\texttt{lsusb}\text{, }\texttt{lspci}\text{, ...).}}$<br>$\color{#374151}{\text{Công cụ liệt kê thông tin phần cứng.}}$
- $\color{RoyalBlue}{\text{Tools to manipulate USB devices.}}$<br>$\color{#374151}{\text{Công cụ thao tác thiết bị USB.}}$
- $\color{RoyalBlue}{\text{Concepts of }\texttt{sysfs}\text{, }\texttt{udev}\text{, }\texttt{dbus}\text{.}}$<br>$\color{#374151}{\text{Khái niệm }\texttt{sysfs}\text{, }\texttt{udev}\text{, }\texttt{dbus}\text{.}}$

Terms / Thuật ngữ: `/sys/`, `/proc/`, `/dev/`, `modprobe`, `lsmod`, `lspci`, `lsusb`

## 2. BIOS / UEFI configuration utility / Tiện ích cấu hình BIOS/UEFI

- $\color{RoyalBlue}{\text{Opened by pressing a key at power-on: usually }\texttt{Del}\text{, }\texttt{F2}\text{ or }\texttt{F12}\text{.}}$<br>$\color{#374151}{\text{Mở bằng phím bấm lúc bật máy: thường là }\texttt{Del}\text{, }\texttt{F2}\text{ hoặc }\texttt{F12}\text{.}}$
- $\color{RoyalBlue}{\text{BIOS is the older firmware (until mid 2000s); UEFI is the newer replacement. The utility is still often called "BIOS".}}$<br>$\color{#374151}{\text{BIOS là firmware cũ (đến giữa những năm 2000); UEFI là bản thay thế mới. Tiện ích vẫn thường được gọi là "BIOS".}}$
- $\color{RoyalBlue}{\text{Enable/disable integrated peripherals.}}$<br>$\color{#374151}{\text{Bật/tắt thiết bị tích hợp.}}$
- $\color{RoyalBlue}{\text{Activate basic error protection, change IRQ and DMA settings.}}$<br>$\color{#374151}{\text{Bật bảo vệ lỗi cơ bản, đổi IRQ và DMA.}}$
- $\color{RoyalBlue}{\text{Set RAM transfer rates; disable unneeded CPU features (lower power, more security).}}$<br>$\color{#374151}{\text{Đặt tốc độ RAM; tắt tính năng CPU không cần (giảm điện năng, tăng bảo mật).}}$
- $\color{RoyalBlue}{\text{Define the }\textbf{boot order}\text{ of storage devices. The wrong device first means the OS may not load.}}$<br>$\color{#374151}{\text{Đặt }\textbf{thứ tự khởi động}\text{ của thiết bị lưu trữ. Sai thiết bị đứng đầu thì OS có thể không nạp được.}}$

## 3. Inspecting hardware / Kiểm tra phần cứng

$\color{RoyalBlue}{\text{Two ways: specialized commands, or reading files in the pseudo-filesystems }\texttt{/proc}\text{ and }\texttt{/sys}\text{.}}$<br>$\color{#374151}{\text{Hai cách: dùng lệnh chuyên dụng, hoặc đọc file trong pseudo-filesystem }\texttt{/proc}\text{ và }\texttt{/sys}\text{.}}$

### 3.1 Commands / Lệnh

| Command | Purpose |
|---|---|
| `lspci` | $\color{RoyalBlue}{\text{Devices on the PCI bus}}$<br>$\color{#374151}{\text{Thiết bị trên bus PCI}}$ |
| `lsusb` | $\color{RoyalBlue}{\text{USB devices}}$<br>$\color{#374151}{\text{Thiết bị USB}}$ |
| `lsmod` | $\color{RoyalBlue}{\text{Loaded kernel modules}}$<br>$\color{#374151}{\text{Module kernel đang nạp}}$ |
| `modprobe` | $\color{RoyalBlue}{\text{Load / unload modules}}$<br>$\color{#374151}{\text{Nạp / gỡ module}}$ |
| `modinfo` | $\color{RoyalBlue}{\text{Info about a module}}$<br>$\color{#374151}{\text{Thông tin về một module}}$ |

$\color{RoyalBlue}{\text{Hardware commands often need root (or }\texttt{sudo}\text{) for full output.}}$<br>$\color{#374151}{\text{Lệnh phần cứng thường cần root (hoặc }\texttt{sudo}\text{) để có đầy đủ thông tin.}}$

**lspci**

```
$ lspci
01:00.0 VGA compatible controller: NVIDIA Corporation GM107 [GeForce GTX 750 Ti] (rev a2)
04:02.0 Network controller: Ralink corp. RT2561/RT61 802.11g PCI
```

- $\color{RoyalBlue}{\text{The leading hex number is the device address.}}$<br>$\color{#374151}{\text{Số hex ở đầu là địa chỉ thiết bị.}}$
- $\color{RoyalBlue}{\text{}\texttt{lspci -s 04:02.0 -v}\text{: details of one device (shows }\texttt{kernel driver in use}\text{).}}$<br>$\color{#374151}{\text{chi tiết một thiết bị (hiện }\texttt{kernel driver in use}\text{).}}$
- $\color{RoyalBlue}{\text{}\texttt{lspci -s 01:00.0 -k}\text{: shows }\texttt{kernel driver in use}\text{ and }\texttt{kernel modules}\text{.}}$<br>$\color{#374151}{\text{hiện module đang dùng và các module liên quan.}}$
- $\color{RoyalBlue}{\text{Device identified + module loaded = device should be ready for use.}}$<br>$\color{#374151}{\text{Thiết bị được nhận diện + module đã nạp = thiết bị sẵn sàng dùng.}}$

**lsusb**

- $\color{RoyalBlue}{\text{}\texttt{lsusb}\text{: list devices (}\texttt{Bus 001 Device 029: ID 1781:0c9f ...}\text{).}}$<br>$\color{#374151}{\text{liệt kê thiết bị.}}$
- $\color{RoyalBlue}{\text{}\texttt{lsusb -v -d 1781:0c9f}\text{: verbose for one vendor:product ID (}\texttt{-d}\text{).}}$<br>$\color{#374151}{\text{chi tiết theo ID vendor:product (}\texttt{-d}\text{).}}$
- $\color{RoyalBlue}{\text{}\texttt{lsusb -t}\text{: hierarchical tree, shows }\texttt{Class=}\text{ and }\texttt{Driver=}\text{ (e.g. }\texttt{Driver=btusb}\text{).}}$<br>$\color{#374151}{\text{dạng cây phân cấp, hiện }\texttt{Class=}\text{ và }\texttt{Driver=}\text{.}}$
- $\color{RoyalBlue}{\text{}\texttt{lsusb -s 01:20}\text{: select by Bus:Device number.}}$<br>$\color{#374151}{\text{chọn theo số Bus:Device.}}$
- $\color{RoyalBlue}{\text{Some devices have no module (the application talks to them directly).}}$<br>$\color{#374151}{\text{Một số thiết bị không có module (ứng dụng giao tiếp trực tiếp).}}$

**lsmod**: 3 columns / 3 cột: `Module`, `Size`, `Used by`.

| Column | Meaning |
|---|---|
| `Module` | $\color{RoyalBlue}{\text{Module name}}$<br>$\color{#374151}{\text{Tên module}}$ |
| `Size` | $\color{RoyalBlue}{\text{RAM used, in bytes}}$<br>$\color{#374151}{\text{RAM chiếm dụng, tính bằng byte}}$ |
| `Used by` | $\color{RoyalBlue}{\text{Dependent modules}}$<br>$\color{#374151}{\text{Các module phụ thuộc}}$ |

**modprobe / modinfo**

- $\color{RoyalBlue}{\text{}\texttt{modprobe -r MODULE}\text{: unload a module and related modules (only if not in use).}}$<br>$\color{#374151}{\text{gỡ module và các module liên quan (chỉ khi không được dùng).}}$
- Example / Ví dụ: `# modprobe -r snd-hda-intel`
- $\color{RoyalBlue}{\text{Error }\texttt{Module bluetooth is in use}\text{ means a running process uses it.}}$<br>$\color{#374151}{\text{Lỗi }\texttt{Module bluetooth is in use}\text{ nghĩa là có tiến trình đang chạy dùng nó.}}$
- $\color{RoyalBlue}{\text{}\texttt{modinfo MODULE}\text{: description, file, author, license, dependencies, parameters.}}$<br>$\color{#374151}{\text{mô tả, file, tác giả, giấy phép, phụ thuộc, tham số.}}$
- $\color{RoyalBlue}{\text{}\texttt{modinfo -p MODULE}\text{: only the parameters.}}$<br>$\color{#374151}{\text{chỉ hiện tham số.}}$
- $\color{RoyalBlue}{\text{Persistent parameters: }\texttt{/etc/modprobe.conf}\text{ or }\texttt{/etc/modprobe.d/*.conf}\text{.}}$<br>$\color{#374151}{\text{Tham số cố định: }\texttt{/etc/modprobe.conf}\text{ hoặc }\texttt{/etc/modprobe.d/*.conf}\text{.}}$
- Example / Ví dụ: `options nouveau modeset=0` in `/etc/modprobe.d/nouveau.conf`.
- $\color{RoyalBlue}{\text{Block auto-loading: }\texttt{blacklist nouveau}\text{ in }\texttt{/etc/modprobe.d/blacklist.conf}\text{ (needed when proprietary }\texttt{nvidia}\text{ is installed).}}$<br>$\color{#374151}{\text{Chặn tự nạp: }\texttt{blacklist nouveau}\text{ trong }\texttt{/etc/modprobe.d/blacklist.conf}\text{ (cần khi cài driver }\texttt{nvidia}\text{ độc quyền).}}$
- $\color{RoyalBlue}{\text{Preferred: a separate }\texttt{/etc/modprobe.d/<module\_name>.conf}\text{.}}$<br>$\color{#374151}{\text{Nên dùng file riêng }\texttt{/etc/modprobe.d/<module\_name>.conf}\text{.}}$

### 3.2 Information files / File thông tin

$\color{RoyalBlue}{\text{Pseudo-filesystems exist only in RAM while the system runs.}}$<br>$\color{#374151}{\text{Pseudo-filesystem chỉ tồn tại trong RAM khi hệ thống chạy.}}$

$\color{RoyalBlue}{\text{}\texttt{/proc}\text{: processes and hardware resources.}}$<br>$\color{#374151}{\text{tiến trình và tài nguyên phần cứng.}}$

| File | Content |
|---|---|
| `/proc/cpuinfo` | $\color{RoyalBlue}{\text{CPU details, also }\texttt{bugs:}\text{ line, e.g. }\texttt{cpu\_meltdown}\text{}}$<br>$\color{#374151}{\text{Chi tiết CPU, có dòng }\texttt{bugs:}\text{}}$ |
| `/proc/interrupts` | $\color{RoyalBlue}{\text{Interrupts per I/O device per CPU}}$<br>$\color{#374151}{\text{Ngắt theo thiết bị I/O và theo CPU}}$ |
| `/proc/ioports` | $\color{RoyalBlue}{\text{Registered I/O port regions}}$<br>$\color{#374151}{\text{Vùng cổng I/O đã đăng ký}}$ |
| `/proc/dma` | $\color{RoyalBlue}{\text{Registered DMA channels}}$<br>$\color{#374151}{\text{Kênh DMA đã đăng ký}}$ |

$\color{RoyalBlue}{\text{}\texttt{/sys}\text{ (sysfs): device information and kernel data related to hardware. }\texttt{udev}\text{ relies on it.}}$<br>$\color{#374151}{\text{thông tin thiết bị và dữ liệu kernel liên quan phần cứng. }\texttt{udev}\text{ dựa vào nó.}}$

### 3.3 `/dev` and udev / `/dev` và udev

- $\color{RoyalBlue}{\text{Every file in }\texttt{/dev}\text{ is associated with a device.}}$<br>$\color{#374151}{\text{Mỗi file trong }\texttt{/dev}\text{ gắn với một thiết bị.}}$
- $\color{RoyalBlue}{\text{}\textbf{udev}\text{ creates device files in }\texttt{/dev}\text{ dynamically using rules.}}$<br>$\color{#374151}{\text{}\textbf{udev}\text{ tạo file thiết bị trong }\texttt{/dev}\text{ một cách động theo các rule.}}$
- $\color{RoyalBlue}{\text{Kernel captures the hardware event, passes it to udev, udev creates the file.}}$<br>$\color{#374151}{\text{Kernel bắt sự kiện phần cứng, chuyển cho udev, udev tạo file.}}$
- $\color{RoyalBlue}{\text{Rules are in }\texttt{/etc/udev/rules.d/}\text{ (most provided by the distribution; custom ones can be added).}}$<br>$\color{#374151}{\text{Rule nằm ở }\texttt{/etc/udev/rules.d/}\text{ (phần lớn do distro cung cấp; có thể thêm rule riêng).}}$
- $\color{RoyalBlue}{\text{}\textbf{Coldplug}\text{: devices present at power-up. }\textbf{Hotplug}\text{: devices detected while running (kernel supports hotplug since 2.6).}}$<br>$\color{#374151}{\text{}\textbf{Coldplug}\text{: thiết bị có sẵn lúc bật máy. }\textbf{Hotplug}\text{: thiết bị phát hiện khi đang chạy (kernel hỗ trợ từ 2.6).}}$

## 4. Storage Device Naming / Cách đặt tên thiết bị lưu trữ

$\color{RoyalBlue}{\text{Storage devices are }\textbf{block devices}\text{, identified by files in }\texttt{/dev}\text{.}}$<br>$\color{#374151}{\text{Thiết bị lưu trữ là }\textbf{block device}\text{, được nhận diện bằng file trong }\texttt{/dev}\text{.}}$

| Device type | Naming |
|---|---|
| $\color{RoyalBlue}{\text{Legacy IDE disk}}$<br>$\color{#374151}{\text{Ổ IDE cũ}}$ | `/dev/hda`, `/dev/hdb` (first channel), `/dev/hdc`, `/dev/hdd` (second channel); `/dev/hda1`, ... |
| $\color{RoyalBlue}{\text{Floppy}}$<br>$\color{#374151}{\text{Đĩa mềm}}$ | `/dev/fd0`, `/dev/fd1` |
| SATA / SCSI / SSD / USB (kernel 2.4+) | `/dev/sda`, `/dev/sdb`, ...; `/dev/sda1`, `/dev/sda2`, ... |
| $\color{RoyalBlue}{\text{SD / memory card}}$<br>$\color{#374151}{\text{Thẻ nhớ SD}}$ | `/dev/mmcblk0`; `/dev/mmcblk0p1`, `/dev/mmcblk0p2`, ... |
| NVMe SSD | `/dev/nvme0n1`; `/dev/nvme0n1p1`, `/dev/nvme0n1p2`, ... |

### 4.1 Naming order rules / Quy tắc thứ tự đặt tên

**sd\* (SATA / SCSI / SSD / USB)**

$\color{RoyalBlue}{\text{Letters are assigned in the order the kernel detects the disks: a, b, c, ... The number after the letters is the partition number, starting from 1.}}$<br>$\color{#374151}{\text{Chữ cái gán theo thứ tự kernel phát hiện ổ: a, b, c, ... Số phía sau là số phân vùng, bắt đầu từ 1.}}$

| Device | Meaning |
|---|---|
| `/dev/sda` | $\color{RoyalBlue}{\text{1st disk}}$<br>$\color{#374151}{\text{Ổ thứ 1}}$ |
| `/dev/sdb` | $\color{RoyalBlue}{\text{2nd disk}}$<br>$\color{#374151}{\text{Ổ thứ 2}}$ |
| `/dev/sdc` | $\color{RoyalBlue}{\text{3rd disk, e.g. a USB stick plugged in later}}$<br>$\color{#374151}{\text{Ổ thứ 3, vd USB cắm sau}}$ |
| `/dev/sdz` then `/dev/sdaa` | $\color{RoyalBlue}{\text{After z, naming continues with aa, ab, ...}}$<br>$\color{#374151}{\text{Sau z, tên tiếp tục là aa, ab, ...}}$ |
| `/dev/sda1` | $\color{RoyalBlue}{\text{1st partition of the 1st disk}}$<br>$\color{#374151}{\text{Phân vùng 1 của ổ 1}}$ |
| `/dev/sdb2` | $\color{RoyalBlue}{\text{2nd partition of the 2nd disk}}$<br>$\color{#374151}{\text{Phân vùng 2 của ổ 2}}$ |

> $\color{RoyalBlue}{\text{Warning / Cảnh báo: the letter depends on detection order and can change after a reboot or when devices are added. Use UUID or LABEL in }\texttt{/etc/fstab}\text{ for reliability.}}$<br>$\color{#374151}{\text{chữ cái phụ thuộc thứ tự phát hiện và có thể đổi sau khi reboot hoặc thêm thiết bị. Nên dùng UUID hoặc LABEL trong }\texttt{/etc/fstab}\text{.}}$

**hd\* (legacy IDE / IDE cũ)**

$\color{RoyalBlue}{\text{Letters follow the IDE channel and master/slave position.}}$<br>$\color{#374151}{\text{Chữ cái theo kênh IDE và vị trí master/slave.}}$

| Device | Position |
|---|---|
| `/dev/hda` | $\color{RoyalBlue}{\text{Primary channel, master}}$<br>$\color{#374151}{\text{Kênh chính, master}}$ |
| `/dev/hdb` | $\color{RoyalBlue}{\text{Primary channel, slave}}$<br>$\color{#374151}{\text{Kênh chính, slave}}$ |
| `/dev/hdc` | $\color{RoyalBlue}{\text{Secondary channel, master}}$<br>$\color{#374151}{\text{Kênh phụ, master}}$ |
| `/dev/hdd` | $\color{RoyalBlue}{\text{Secondary channel, slave}}$<br>$\color{#374151}{\text{Kênh phụ, slave}}$ |

$\color{RoyalBlue}{\text{In kernel 2.4+, IDE disks can also appear as }\texttt{sd*}\text{ (master = }\texttt{sda}\text{, slave = }\texttt{sdb}\text{ on the first channel).}}$<br>$\color{#374151}{\text{Từ kernel 2.4, ổ IDE cũng có thể hiện là }\texttt{sd*}\text{ (master = }\texttt{sda}\text{, slave = }\texttt{sdb}\text{ ở kênh đầu).}}$

$\color{RoyalBlue}{\text{}\textbf{fd* (floppy / đĩa mềm)**: numbered from 0}\text{}\texttt{fd0}\text{ first drive, }\texttt{fd1}\text{ second. No partitions.}}$<br>$\color{#374151}{\text{đánh số từ 0: }\texttt{fd0}\text{ ổ thứ nhất, }\texttt{fd1}\text{ ổ thứ hai. Không có phân vùng.}}$

$\color{RoyalBlue}{\text{}\textbf{mmcblk* (SD card / thẻ SD)**: forma}\text{}\texttt{mmcblk<N>p<M>}\text{. Cards are numbered from 0. The letter }\texttt{p}\text{ separates the disk number from the partition number.}}$<br>$\color{#374151}{\text{định dạng }\texttt{mmcblk<N>p<M>}\text{. Thẻ đánh số từ 0. Chữ }\texttt{p}\text{ ngăn số ổ và số phân vùng.}}$

| Device | Meaning |
|---|---|
| `/dev/mmcblk0` | $\color{RoyalBlue}{\text{1st card}}$<br>$\color{#374151}{\text{Thẻ thứ 1}}$ |
| `/dev/mmcblk0p1` | $\color{RoyalBlue}{\text{1st partition of the 1st card}}$<br>$\color{#374151}{\text{Phân vùng 1 của thẻ 1}}$ |
| `/dev/mmcblk1p2` | $\color{RoyalBlue}{\text{2nd partition of the 2nd card}}$<br>$\color{#374151}{\text{Phân vùng 2 của thẻ 2}}$ |

$\color{RoyalBlue}{\text{}\textbf{nvme* (NVMe SSD)**: forma}\text{}\texttt{nvme<C>n<N>p<M>}\text{. Controller starts from 0, namespace from 1; a typical SSD has one namespace.}}$<br>$\color{#374151}{\text{định dạng }\texttt{nvme<C>n<N>p<M>}\text{. Controller bắt đầu từ 0, namespace từ 1; SSD thông thường có một namespace.}}$

| Device | Meaning |
|---|---|
| `/dev/nvme0n1` | $\color{RoyalBlue}{\text{1st NVMe controller, namespace 1 (the whole disk)}}$<br>$\color{#374151}{\text{Controller NVMe 1, namespace 1 (cả ổ)}}$ |
| `/dev/nvme0n1p1` | $\color{RoyalBlue}{\text{Partition 1 of that disk}}$<br>$\color{#374151}{\text{Phân vùng 1 của ổ đó}}$ |
| `/dev/nvme1n1p3` | $\color{RoyalBlue}{\text{Partition 3 of the 2nd NVMe SSD}}$<br>$\color{#374151}{\text{Phân vùng 3 của SSD NVMe thứ 2}}$ |

### 4.2 Partition numbering (MBR) / Đánh số phân vùng (MBR)

$\color{RoyalBlue}{\text{MBR allows at most 4 primary partitions (numbers 1 to 4). To have more, one primary becomes an }\textbf{extended}\text{ partition that holds }\textbf{logical}\text{ partitions, which are always numbered from }\textbf{5}\text{, even if fewer than 4 primaries exist.}}$<br>$\color{#374151}{\text{MBR cho tối đa 4 phân vùng primary (số 1 đến 4). Muốn nhiều hơn, một primary trở thành phân vùng }\textbf{extended}\text{ chứa các phân vùng }\textbf{logical}\text{, luôn đánh số từ }\textbf{5}\text{, kể cả khi có ít hơn 4 primary.}}$

```
$ lsblk /dev/sda
NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
sda      8:0    0  500G  0 disk
├─sda1   8:1    0  100G  0 part /
├─sda2   8:2    0   50G  0 part /home
├─sda3   8:3    0    8G  0 part [SWAP]
├─sda4   8:4    0    1K  0 part            <- extended / phân vùng mở rộng
├─sda5   8:5    0  200G  0 part            <- logical
└─sda6   8:6    0  142G  0 part            <- logical
```

$\color{RoyalBlue}{\text{GPT has no extended/logical concept: partitions are simply numbered 1, 2, 3, ...}}$<br>$\color{#374151}{\text{GPT không có khái niệm extended/logical: phân vùng chỉ đánh số 1, 2, 3, ...}}$

### 4.3 Examples / Ví dụ

$\color{RoyalBlue}{\text{}\textbf{Example 1 / Ví dụ 1:}\text{ a PC with one SATA disk and one NVMe SSD}}$<br>$\color{#374151}{\text{PC có một ổ SATA và một SSD NVMe}}$

```
$ lsblk
NAME        MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
sda           8:0    0 931.5G  0 disk
└─sda1        8:1    0 931.5G  0 part /data
nvme0n1     259:0    0 476.9G  0 disk
├─nvme0n1p1 259:1    0   512M  0 part /boot/efi
├─nvme0n1p2 259:2    0     1G  0 part /boot
└─nvme0n1p3 259:3    0 475.4G  0 part /
```

$\color{RoyalBlue}{\text{}\textbf{Example 2 / Ví dụ 2:}\text{ plug in a USB stick and an SD card}}$<br>$\color{#374151}{\text{cắm USB và thẻ SD}}$

```
$ lsblk
NAME        MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
sda           8:0    0 931.5G  0 disk
└─sda1        8:1    0 931.5G  0 part /data
sdb           8:16   1  14.9G  0 disk          <- USB stick / USB (letter b: next free)
└─sdb1        8:17   1  14.9G  0 part /run/media/user/USB
mmcblk0     179:0    0  29.7G  0 disk          <- SD card / thẻ SD
└─mmcblk0p1 179:1    0  29.7G  0 part /run/media/user/SD
nvme0n1     259:0    0 476.9G  0 disk
└─nvme0n1p1 259:1    0 476.9G  0 part /
```

$\color{RoyalBlue}{\text{}\textbf{Example 3 / Ví dụ 3:}\text{ a server with 3 SATA disks}}$<br>$\color{#374151}{\text{server có 3 ổ SATA}}$

| Device | Description |
|---|---|
| `/dev/sda`, `/dev/sda1`, `/dev/sda2` | $\color{RoyalBlue}{\text{OS disk, 2 partitions}}$<br>$\color{#374151}{\text{Ổ hệ điều hành, 2 phân vùng}}$ |
| `/dev/sdb`, `/dev/sdb1` | $\color{RoyalBlue}{\text{Data disk 1}}$<br>$\color{#374151}{\text{Ổ dữ liệu 1}}$ |
| `/dev/sdc`, `/dev/sdc1` | $\color{RoyalBlue}{\text{Data disk 2}}$<br>$\color{#374151}{\text{Ổ dữ liệu 2}}$ |

$\color{RoyalBlue}{\text{}\textbf{Example 4 / Ví dụ 4:}\text{ an old PC with 2 IDE disks and a floppy drive}}$<br>$\color{#374151}{\text{PC cũ có 2 ổ IDE và một ổ đĩa mềm}}$

| Device | Description |
|---|---|
| `/dev/hda`, `/dev/hda1`, `/dev/hda2` | $\color{RoyalBlue}{\text{Primary master disk}}$<br>$\color{#374151}{\text{Ổ master kênh chính}}$ |
| `/dev/hdc`, `/dev/hdc1` | $\color{RoyalBlue}{\text{Secondary master disk}}$<br>$\color{#374151}{\text{Ổ master kênh phụ}}$ |
| `/dev/fd0` | $\color{RoyalBlue}{\text{Floppy drive}}$<br>$\color{#374151}{\text{Ổ đĩa mềm}}$ |

## 5. Exercises 101.1 / Bài tập 101.1

### Guided Exercises / Bài tập có hướng dẫn

$\color{RoyalBlue}{\text{}\textbf{1.}\text{ An OS is unable to boot after adding a second SATA disk. All parts are not defective. Possible cause?}}$<br>$\color{#374151}{\text{HĐH không boot được sau khi thêm ổ SATA thứ hai. Các linh kiện đều không hỏng. Nguyên nhân có thể?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The boot device order should be configured in the BIOS setup utility, otherwise the BIOS may not be able to run the bootloader.}}$<br>$\color{#374151}{\text{Thứ tự thiết bị khởi động cần được cấu hình trong BIOS, nếu không BIOS có thể không chạy được bootloader.}}$

$\color{RoyalBlue}{\text{}\textbf{2.}\text{ You want to verify the external video card on the PCI bus without opening the case. Which command lists its details as detected by the OS?}}$<br>$\color{#374151}{\text{Muốn kiểm tra card đồ họa rời trên bus PCI mà không mở máy. Lệnh nào liệt kê chi tiết như HĐH phát hiện?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{lspci}\text{ lists detailed information about all devices on the PCI bus.}}$<br>$\color{#374151}{\text{}\texttt{lspci}\text{ liệt kê thông tin chi tiết của mọi thiết bị trên bus PCI.}}$

$\color{RoyalBlue}{\text{}\textbf{3.}\text{ Given the line }\texttt{03:00.0 RAID bus controller: LSI Logic / Symbios Logic MegaRAID SAS 2208 [Thunderbolt] (rev 05)}\text{, which command identifies the kernel module in use?}}$<br>$\color{#374151}{\text{Với dòng trên, lệnh nào xác định module kernel đang dùng?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{lspci -s 03:00.0 -v}\text{ or }\texttt{lspci -s 03:00.0 -k}\text{}}$<br>$\color{#374151}{\text{}\texttt{lspci -s 03:00.0 -v}\text{ hoặc }\texttt{lspci -s 03:00.0 -k}\text{}}$

$\color{RoyalBlue}{\text{}\textbf{4.}\text{ }\texttt{modprobe -r bluetooth}\text{ gives }\texttt{modprobe: FATAL: Module bluetooth is in use.}\text{ Possible cause?}}$<br>$\color{#374151}{\text{}\texttt{modprobe -r bluetooth}\text{ báo module đang được dùng. Nguyên nhân có thể?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The module is being used by a running process.}}$<br>$\color{#374151}{\text{Module đang được một tiến trình đang chạy sử dụng.}}$

### Explorational Exercises / Bài tập mở rộng

$\color{RoyalBlue}{\text{}\textbf{1.}\text{ Some x86 servers with older BIOS will not boot if a keyboard is not detected. How to avoid this?}}$<br>$\color{#374151}{\text{Một số server x86 BIOS cũ không boot nếu không có bàn phím. Cách tránh?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The BIOS configuration utility has an option to deactivate the locking of the computer when a keyboard is not found.}}$<br>$\color{#374151}{\text{Tiện ích BIOS có tùy chọn tắt việc khóa máy khi không tìm thấy bàn phím.}}$

$\color{RoyalBlue}{\text{}\textbf{2.}\text{ Why is }\texttt{lspci}\text{ absent on ARM machines like the Raspberry Pi?}}$<br>$\color{#374151}{\text{Vì sao }\texttt{lspci}\text{ không có trên máy ARM như Raspberry Pi?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ Unlike most x86 machines, an ARM board like the Raspberry Pi lacks a PCI bus, so }\texttt{lspci}\text{ is useless.}}$<br>$\color{#374151}{\text{Khác với đa số máy x86, board ARM như Raspberry Pi không có bus PCI nên }\texttt{lspci}\text{ vô dụng.}}$

$\color{RoyalBlue}{\text{}\textbf{3.}\text{ How will an external USB hard drive be named in }\texttt{/dev/}\text{ on a router with no other block device?}}$<br>$\color{#374151}{\text{Ổ cứng USB ngoài được đặt tên thế nào trong }\texttt{/dev/}\text{ trên router không có block device nào khác?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ Modern kernels identify USB hard drives as SATA devices, so it is }\texttt{/dev/sda}\text{.}}$<br>$\color{#374151}{\text{Kernel hiện đại nhận ổ USB như thiết bị SATA nên là }\texttt{/dev/sda}\text{.}}$

$\color{RoyalBlue}{\text{}\textbf{4.}\text{ How can a recent Linux kernel tell if the CPU is vulnerable to Meltdown?}}$<br>$\color{#374151}{\text{Kernel Linux mới cho biết CPU có dính Meltdown bằng cách nào?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{/proc/cpuinfo}\text{ has a line showing known bugs, like }\texttt{bugs: cpu\_meltdown}\text{.}}$<br>$\color{#374151}{\text{}\texttt{/proc/cpuinfo}\text{ có dòng liệt kê lỗi đã biết, như }\texttt{bugs: cpu\_meltdown}\text{.}}$

---

# 101.2 Boot the system / Khởi động hệ thống (weight 3)

## 1. Key knowledge / Kiến thức chính

- $\color{RoyalBlue}{\text{Provide common commands to the boot loader and options to the kernel at boot time.}}$<br>$\color{#374151}{\text{Dùng lệnh phổ biến của boot loader và tùy chọn kernel lúc boot.}}$
- $\color{RoyalBlue}{\text{Boot sequence from BIOS/UEFI to boot completion.}}$<br>$\color{#374151}{\text{Trình tự boot từ BIOS/UEFI đến khi hoàn tất.}}$
- $\color{RoyalBlue}{\text{Understand SysVinit and systemd; awareness of Upstart.}}$<br>$\color{#374151}{\text{Hiểu SysVinit và systemd; biết về Upstart.}}$
- $\color{RoyalBlue}{\text{Check boot events in the log files.}}$<br>$\color{#374151}{\text{Kiểm tra sự kiện boot trong file log.}}$

Terms / Thuật ngữ: `dmesg`, `journalctl`, BIOS, UEFI, bootloader, kernel, initramfs, init, SysVinit, systemd

## 2. Overall flow / Luồng tổng quát

$\color{RoyalBlue}{\text{Firmware (BIOS/UEFI) → bootloader → kernel (+ initramfs) → }\texttt{init}\text{ (service manager).}}$<br>$\color{#374151}{\text{Firmware (BIOS/UEFI) → bootloader → kernel (+ initramfs) → }\texttt{init}\text{ (trình quản lý dịch vụ).}}$

## 3. BIOS vs UEFI

### BIOS

- $\color{RoyalBlue}{\text{Firmware in a non-volatile chip on the motherboard.}}$<br>$\color{#374151}{\text{Firmware nằm trong chip không bay hơi trên mainboard.}}$
- $\color{RoyalBlue}{\text{Loads the first stage of the bootloader (bootstrap) from the }\textbf{first 440 bytes}\text{ of the first storage device (order set in the BIOS utility).}}$<br>$\color{#374151}{\text{Nạp giai đoạn đầu của bootloader (bootstrap) từ }\textbf{440 byte đầu}\text{ của thiết bị lưu trữ đầu tiên (thứ tự đặt trong BIOS).}}$
- $\color{RoyalBlue}{\text{The first 512 bytes = }\textbf{MBR}\text{ (DOS partition schema): bootstrap + partition table.}}$<br>$\color{#374151}{\text{512 byte đầu = }\textbf{MBR}\text{ (lược đồ phân vùng DOS): bootstrap + bảng phân vùng.}}$
- $\color{RoyalBlue}{\text{If the MBR is incorrect, the system cannot boot.}}$<br>$\color{#374151}{\text{Nếu MBR sai, hệ thống không boot được.}}$

Boot steps (BIOS) / Các bước boot (BIOS):

$\color{RoyalBlue}{\text{1. }\textbf{POST}\text{ (power-on self-test) finds simple hardware failures.}}$<br>$\color{#374151}{\text{}\textbf{POST}\text{ (tự kiểm tra khi bật nguồn) tìm lỗi phần cứng đơn giản.}}$
$\color{RoyalBlue}{\text{2. BIOS activates basic components (video, keyboard, storage).}}$<br>$\color{#374151}{\text{BIOS kích hoạt thành phần cơ bản (video, bàn phím, lưu trữ).}}$
$\color{RoyalBlue}{\text{3. BIOS loads the first stage of the bootloader from the MBR.}}$<br>$\color{#374151}{\text{BIOS nạp giai đoạn đầu bootloader từ MBR.}}$
$\color{RoyalBlue}{\text{4. First stage calls the second stage, which shows boot options and loads the kernel.}}$<br>$\color{#374151}{\text{Giai đoạn đầu gọi giai đoạn hai, hiện tùy chọn boot và nạp kernel.}}$

### UEFI

- $\color{RoyalBlue}{\text{Firmware that can identify partitions and read many filesystems.}}$<br>$\color{#374151}{\text{Firmware nhận diện được phân vùng và đọc nhiều filesystem.}}$
- $\color{RoyalBlue}{\text{}\textbf{Does not use the MBR}\text{; uses settings in }\textbf{NVRAM}\text{ (on the motherboard).}}$<br>$\color{#374151}{\text{}\textbf{Không dùng MBR}\text{; dùng thiết lập lưu trong }\textbf{NVRAM}\text{ (trên mainboard).}}$
- $\color{RoyalBlue}{\text{NVRAM points to }\textbf{EFI applications}\text{ (bootloaders, OS selectors, diagnostic/repair tools).}}$<br>$\color{#374151}{\text{NVRAM trỏ tới }\textbf{EFI application}\text{ (bootloader, bộ chọn OS, công cụ chẩn đoán/sửa chữa).}}$
- $\color{RoyalBlue}{\text{EFI applications live in the }\textbf{ESP (EFI System Partition)}\text{, which must not be shared with other system filesystems (root, user data).}}$<br>$\color{#374151}{\text{EFI application nằm trong }\textbf{ESP (EFI System Partition)}\text{, không được dùng chung với filesystem hệ thống khác (root, dữ liệu người dùng).}}$
- $\color{RoyalBlue}{\text{Standard filesystems: FAT12, FAT16, FAT32 (block devices), ISO-9660 (optical).}}$<br>$\color{#374151}{\text{Filesystem chuẩn: FAT12, FAT16, FAT32 (block device), ISO-9660 (đĩa quang).}}$
- $\color{RoyalBlue}{\text{The }\texttt{EFI}\text{ directory in the ESP holds the applications pointed to by NVRAM entries.}}$<br>$\color{#374151}{\text{Thư mục }\texttt{EFI}\text{ trong ESP chứa các ứng dụng mà mục NVRAM trỏ tới.}}$
- $\color{RoyalBlue}{\text{}\textbf{Secure Boot}\text{: only signed EFI applications can run.}}$<br>$\color{#374151}{\text{}\textbf{Secure Boot}\text{: chỉ chạy EFI application đã ký.}}$

Boot steps (UEFI) / Các bước boot (UEFI):

$\color{RoyalBlue}{\text{1. POST.}}$<br>$\color{#374151}{\text{POST.}}$
$\color{RoyalBlue}{\text{2. UEFI activates basic components.}}$<br>$\color{#374151}{\text{UEFI kích hoạt thành phần cơ bản.}}$
$\color{RoyalBlue}{\text{3. Firmware reads NVRAM and runs the pre-defined EFI application (usually a bootloader) from the ESP.}}$<br>$\color{#374151}{\text{Firmware đọc NVRAM và chạy EFI application định sẵn (thường là bootloader) từ ESP.}}$
$\color{RoyalBlue}{\text{4. The bootloader loads the kernel.}}$<br>$\color{#374151}{\text{Bootloader nạp kernel.}}$

## 4. The bootloader (GRUB) / Bootloader (GRUB)

- $\color{RoyalBlue}{\text{Most popular for Linux on x86: }\textbf{GRUB}\text{ (Grand Unified Bootloader).}}$<br>$\color{#374151}{\text{Phổ biến nhất cho Linux x86: }\textbf{GRUB}\text{.}}$
- $\color{RoyalBlue}{\text{If the menu does not appear: }\texttt{Shift}\text{ (BIOS), }\texttt{Esc}\text{ (UEFI).}}$<br>$\color{#374151}{\text{Nếu menu không hiện: }\texttt{Shift}\text{ (BIOS), }\texttt{Esc}\text{ (UEFI).}}$
- $\color{RoyalBlue}{\text{From the menu: choose a kernel and pass parameters (pattern }\texttt{option=value}\text{).}}$<br>$\color{#374151}{\text{Từ menu: chọn kernel và truyền tham số (dạng }\texttt{option=value}\text{).}}$

### Common kernel parameters / Tham số kernel thường dùng

| Parameter | Meaning |
|---|---|
| `acpi` | $\color{RoyalBlue}{\text{Enable/disable ACPI. }\texttt{acpi=off}\text{ disables it}}$<br>$\color{#374151}{\text{Bật/tắt ACPI. }\texttt{acpi=off}\text{ là tắt}}$ |
| `init` | $\color{RoyalBlue}{\text{Alternative init, e.g. }\texttt{init=/bin/bash}\text{ (shell right after kernel boot)}}$<br>$\color{#374151}{\text{Init thay thế, vd }\texttt{init=/bin/bash}\text{ (vào shell ngay sau khi kernel boot)}}$ |
| `systemd.unit` | $\color{RoyalBlue}{\text{Systemd target to activate, e.g. }\texttt{systemd.unit=graphical.target}\text{. Numeric runlevels also work: }\texttt{1}\text{ or }\texttt{S}\text{}}$<br>$\color{#374151}{\text{Target systemd cần kích hoạt. Runlevel số cũng dùng được: }\texttt{1}\text{ hoặc }\texttt{S}\text{}}$ |
| `mem` | $\color{RoyalBlue}{\text{Amount of available RAM, e.g. }\texttt{mem=512M}\text{ (useful for VMs)}}$<br>$\color{#374151}{\text{Lượng RAM khả dụng (hữu ích cho VM)}}$ |
| `maxcpus` | $\color{RoyalBlue}{\text{Limit visible CPUs, e.g. }\texttt{maxcpus=2}\text{. }\texttt{0}\text{ = }\texttt{nosmp}\text{}}$<br>$\color{#374151}{\text{Giới hạn số CPU thấy được. }\texttt{0}\text{ = }\texttt{nosmp}\text{}}$ |
| `quiet` | $\color{RoyalBlue}{\text{Hide most boot messages}}$<br>$\color{#374151}{\text{Ẩn phần lớn thông báo boot}}$ |
| `vga` | $\color{RoyalBlue}{\text{Video mode. }\texttt{vga=ask}\text{ lists modes}}$<br>$\color{#374151}{\text{Chế độ video. }\texttt{vga=ask}\text{ liệt kê các chế độ}}$ |
| `root` | $\color{RoyalBlue}{\text{Root partition, e.g. }\texttt{root=/dev/sda3}\text{}}$<br>$\color{#374151}{\text{Phân vùng root}}$ |
| `rootflags` | $\color{RoyalBlue}{\text{Mount options for the root filesystem}}$<br>$\color{#374151}{\text{Tùy chọn mount cho filesystem root}}$ |
| `ro` | $\color{RoyalBlue}{\text{Initial mount of root read-only}}$<br>$\color{#374151}{\text{Mount root ban đầu ở chế độ chỉ đọc}}$ |
| `rw` | $\color{RoyalBlue}{\text{Initial mount of root writable}}$<br>$\color{#374151}{\text{Mount root ban đầu cho phép ghi}}$ |

- $\color{RoyalBlue}{\text{Persistent parameters: add to }\texttt{GRUB\_CMDLINE\_LINUX}\text{ in }\texttt{/etc/default/grub}\text{, then run }\texttt{grub-mkconfig -o /boot/grub/grub.cfg}\text{.}}$<br>$\color{#374151}{\text{Tham số cố định: thêm vào }\texttt{GRUB\_CMDLINE\_LINUX}\text{ trong }\texttt{/etc/default/grub}\text{, rồi chạy }\texttt{grub-mkconfig -o /boot/grub/grub.cfg}\text{.}}$
- $\color{RoyalBlue}{\text{Parameters of the current session: }\texttt{/proc/cmdline}\text{.}}$<br>$\color{#374151}{\text{Tham số của phiên hiện tại: }\texttt{/proc/cmdline}\text{.}}$

## 5. System initialization / Khởi tạo hệ thống

$\color{RoyalBlue}{\text{1. Bootloader loads the kernel into RAM.}}$<br>$\color{#374151}{\text{Bootloader nạp kernel vào RAM.}}$
$\color{RoyalBlue}{\text{2. Kernel detects/sets up basic hardware and memory addressing.}}$<br>$\color{#374151}{\text{Kernel phát hiện/thiết lập phần cứng cơ bản và địa chỉ bộ nhớ.}}$
$\color{RoyalBlue}{\text{3. Kernel opens the }\textbf{initramfs}\text{ (initial RAM filesystem): a temporary root filesystem providing modules needed to access the "real" root filesystem.}}$<br>$\color{#374151}{\text{Kernel mở }\textbf{initramfs}\text{: root filesystem tạm, cung cấp module cần để truy cập root filesystem "thật".}}$
$\color{RoyalBlue}{\text{4. When root is available, kernel mounts filesystems in }\texttt{/etc/fstab}\text{ and runs the first program, }\textbf{init}\text{.}}$<br>$\color{#374151}{\text{Khi root sẵn sàng, kernel mount các filesystem trong }\texttt{/etc/fstab}\text{ và chạy chương trình đầu tiên là }\textbf{init}\text{.}}$
$\color{RoyalBlue}{\text{5. }\texttt{init}\text{ runs initialization scripts and daemons. After it loads, the initramfs is removed from RAM.}}$<br>$\color{#374151}{\text{}\texttt{init}\text{ chạy script khởi tạo và daemon. Sau khi nạp xong, initramfs bị xóa khỏi RAM.}}$

| Type | Notes |
|---|---|
| **SysVinit** | $\color{RoyalBlue}{\text{Based on }\textbf{runlevels}\text{ 0 to 6. Only 0, 1 and 6 are the same on all distributions}}$<br>$\color{#374151}{\text{Dựa trên }\textbf{runlevel}\text{ 0 đến 6. Chỉ 0, 1, 6 giống nhau ở mọi distro}}$ |
| **systemd** | $\color{RoyalBlue}{\text{Modern manager with SysV compatibility layer: concurrent, sockets and D-Bus activation, on-demand daemons, cgroups, snapshots, mount control, dependency-based. Default on most distributions}}$<br>$\color{#374151}{\text{Trình quản lý hiện đại có lớp tương thích SysV: chạy song song, kích hoạt bằng socket và D-Bus, daemon theo yêu cầu, cgroups, snapshot, quản lý mount, theo phụ thuộc. Mặc định ở hầu hết distro}}$ |
| **Upstart** | $\color{RoyalBlue}{\text{Substitute for init, parallel loading of services. Used by Ubuntu in the past, replaced by systemd}}$<br>$\color{#374151}{\text{Thay thế init, nạp dịch vụ song song. Ubuntu từng dùng, nay đã chuyển sang systemd}}$ |

## 6. Checking boot events / Kiểm tra sự kiện boot

### dmesg

- $\color{RoyalBlue}{\text{Shows the }\textbf{kernel ring buffer}\text{ (kernel messages, including boot).}}$<br>$\color{#374151}{\text{Hiện }\textbf{kernel ring buffer}\text{ (thông báo kernel, gồm cả boot).}}$
- $\color{RoyalBlue}{\text{The buffer is lost at power-off or with }\texttt{dmesg --clear}\text{.}}$<br>$\color{#374151}{\text{Buffer mất khi tắt máy hoặc dùng }\texttt{dmesg --clear}\text{.}}$
- $\color{RoyalBlue}{\text{Left timestamp = seconds since kernel load began.}}$<br>$\color{#374151}{\text{Mốc thời gian bên trái = số giây từ lúc kernel bắt đầu nạp.}}$
- $\color{RoyalBlue}{\text{}\texttt{dmesg -H}\text{ / }\texttt{--human}\text{: human-readable with automatic pager.}}$<br>$\color{#374151}{\text{dạng dễ đọc, tự động phân trang.}}$

### journalctl (systemd)

| Command | Purpose |
|---|---|
| `journalctl -b` / `--boot` | $\color{RoyalBlue}{\text{Messages of boot}}$<br>$\color{#374151}{\text{Thông báo của lần boot}}$ |
| `journalctl -k` / `--dmesg` | $\color{RoyalBlue}{\text{Kernel messages}}$<br>$\color{#374151}{\text{Thông báo kernel}}$ |
| `journalctl --list-boots` | $\color{RoyalBlue}{\text{List boots (relative number, hash, first/last timestamps)}}$<br>$\color{#374151}{\text{Liệt kê các lần boot (số tương đối, hash, thời điểm đầu/cuối)}}$ |
| `journalctl -b 0` | $\color{RoyalBlue}{\text{Current boot}}$<br>$\color{#374151}{\text{Lần boot hiện tại}}$ |
| `journalctl -b -1` | $\color{RoyalBlue}{\text{Previous boot}}$<br>$\color{#374151}{\text{Lần boot trước}}$ |
| `journalctl -b -2` | $\color{RoyalBlue}{\text{The boot before that}}$<br>$\color{#374151}{\text{Lần boot trước nữa}}$ |
| `journalctl -D DIR` / `--directory=DIR` | $\color{RoyalBlue}{\text{Read journals from another directory}}$<br>$\color{#374151}{\text{Đọc journal ở thư mục khác}}$ |

- $\color{RoyalBlue}{\text{Default journal location: }\texttt{/var/log/journal/}\text{. It is not raw text, so }\texttt{journalctl}\text{ is required to read it.}}$<br>$\color{#374151}{\text{Vị trí journal mặc định: }\texttt{/var/log/journal/}\text{. Không phải text thuần, nên phải dùng }\texttt{journalctl}\text{ để đọc.}}$
- $\color{RoyalBlue}{\text{Other logs: }\texttt{/var/log/}\text{. If boot fails after kernel + initramfs, boot from an alternative medium and read }\texttt{/var/log/}\text{.}}$<br>$\color{#374151}{\text{Log khác: }\texttt{/var/log/}\text{. Nếu boot hỏng sau kernel + initramfs, boot từ phương tiện khác rồi đọc }\texttt{/var/log/}\text{.}}$

## 7. Exercises 101.2 / Bài tập 101.2

### Guided Exercises / Bài tập có hướng dẫn

$\color{RoyalBlue}{\text{}\textbf{1.}\text{ On a machine with BIOS, where is the bootstrap binary located?}}$<br>$\color{#374151}{\text{Trên máy dùng BIOS, bootstrap nằm ở đâu?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ In the MBR of the first storage device, as defined in the BIOS configuration utility.}}$<br>$\color{#374151}{\text{Trong MBR của thiết bị lưu trữ đầu tiên, theo thứ tự đặt trong BIOS.}}$

$\color{RoyalBlue}{\text{}\textbf{2.}\text{ Where are EFI applications located?}}$<br>$\color{#374151}{\text{EFI application nằm ở đâu?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ In the EFI System Partition (ESP), on any available block device with a compatible filesystem (usually FAT32).}}$<br>$\color{#374151}{\text{Trong EFI System Partition (ESP), trên block device bất kỳ có filesystem tương thích (thường FAT32).}}$

$\color{RoyalBlue}{\text{}\textbf{3.}\text{ The system cannot boot due to a wrong root filesystem location. How to give the correct root (}\texttt{/dev/sda3}\text{) as a kernel parameter?}}$<br>$\color{#374151}{\text{Hệ thống không boot vì sai vị trí root. Truyền root đúng (}\texttt{/dev/sda3}\text{) cho kernel thế nào?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ Use the }\texttt{root}\text{ parameter: }\texttt{root=/dev/sda3}\text{.}}$<br>$\color{#374151}{\text{Dùng tham số }\texttt{root}\text{: }\texttt{root=/dev/sda3}\text{.}}$

$\color{RoyalBlue}{\text{}\textbf{4.}\text{ The boot ends with }\texttt{ALERT! /dev/sda3 does not exist. Dropping to a shell!}\text{ Likely cause?}}$<br>$\color{#374151}{\text{Boot dừng với thông báo trên. Nguyên nhân khả dĩ?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The kernel was unable to find the device }\texttt{/dev/sda3}\text{, given as the root filesystem.}}$<br>$\color{#374151}{\text{Kernel không tìm thấy thiết bị }\texttt{/dev/sda3}\text{ được chỉ định làm root filesystem.}}$

### Explorational Exercises / Bài tập mở rộng

$\color{RoyalBlue}{\text{}\textbf{1.}\text{ A newly installed OS can overwrite the MBR, erasing the first stage of the bootloader. Why would this not happen with UEFI?}}$<br>$\color{#374151}{\text{OS mới cài có thể ghi đè MBR. Vì sao UEFI không bị vậy?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ UEFI machines do not use the hard disk's MBR to store the first stage of the bootloader.}}$<br>$\color{#374151}{\text{Máy UEFI không dùng MBR của ổ cứng để lưu giai đoạn đầu của bootloader.}}$

$\color{RoyalBlue}{\text{}\textbf{2.}\text{ Common consequence of installing a custom kernel without an appropriate initramfs image?}}$<br>$\color{#374151}{\text{Hậu quả thường gặp khi cài kernel tùy chỉnh mà không có initramfs phù hợp?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The root filesystem may be inaccessible if its type was compiled as an external kernel module.}}$<br>$\color{#374151}{\text{Root filesystem có thể không truy cập được nếu loại filesystem đó được biên dịch thành module kernel ngoài.}}$

$\color{RoyalBlue}{\text{}\textbf{3.}\text{ Which }\texttt{dmesg}\text{ option automatically paginates its output?}}$<br>$\color{#374151}{\text{Tùy chọn }\texttt{dmesg}\text{ nào tự phân trang?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{dmesg -H}\text{ or }\texttt{dmesg --human}\text{.}}$<br>$\color{#374151}{\text{}\texttt{dmesg -H}\text{ hoặc }\texttt{dmesg --human}\text{.}}$

$\color{RoyalBlue}{\text{}\textbf{4.}\text{ A hard drive from an offline machine is mounted at }\texttt{/mnt/hd}\text{. How to inspect the journal in }\texttt{/mnt/hd/var/log/journal/}\text{?}}$<br>$\color{#374151}{\text{Ổ cứng của máy offline được mount ở }\texttt{/mnt/hd}\text{. Xem journal trong }\texttt{/mnt/hd/var/log/journal/}\text{ thế nào?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{journalctl -D /mnt/hd/var/log/journal}\text{ or }\texttt{journalctl --directory=/mnt/hd/var/log/journal}\text{}}$<br>$\color{#374151}{\text{}\texttt{journalctl -D /mnt/hd/var/log/journal}\text{ hoặc }\texttt{journalctl --directory=/mnt/hd/var/log/journal}\text{}}$

---

# 101.3 Change runlevels / boot targets and shutdown or reboot / Đổi runlevel, boot target và tắt/khởi động lại (weight 3)

## 1. Key knowledge / Kiến thức chính

- $\color{RoyalBlue}{\text{Set the default runlevel or boot target.}}$<br>$\color{#374151}{\text{Đặt runlevel hoặc boot target mặc định.}}$
- $\color{RoyalBlue}{\text{Change between runlevels / boot targets, including single user mode.}}$<br>$\color{#374151}{\text{Chuyển runlevel / boot target, gồm chế độ single user.}}$
- $\color{RoyalBlue}{\text{Shutdown and reboot from the command line.}}$<br>$\color{#374151}{\text{Tắt và khởi động lại bằng dòng lệnh.}}$
- $\color{RoyalBlue}{\text{Alert users before switching runlevels or other major events.}}$<br>$\color{#374151}{\text{Cảnh báo người dùng trước khi đổi runlevel hoặc sự kiện lớn khác.}}$
- $\color{RoyalBlue}{\text{Properly terminate processes.}}$<br>$\color{#374151}{\text{Kết thúc tiến trình đúng cách.}}$
- $\color{RoyalBlue}{\text{Awareness of }\texttt{acpid}\text{.}}$<br>$\color{#374151}{\text{Biết về }\texttt{acpid}\text{.}}$

Terms / Thuật ngữ: `/etc/inittab`, `shutdown`, `init`, `/etc/init.d/`, `telinit`, `systemd`, `systemctl`, `/etc/systemd/`, `/usr/lib/systemd/`, `wall`

$\color{RoyalBlue}{\text{The service manager is the first program started by the kernel, so its }\textbf{PID is always 1}\text{.}}$<br>$\color{#374151}{\text{Trình quản lý dịch vụ là chương trình đầu tiên kernel chạy, nên }\textbf{PID luôn là 1}\text{.}}$

## 2. SysVinit

### Runlevels

| Runlevel | Purpose |
|---|---|
| 0 | $\color{RoyalBlue}{\text{System shutdown}}$<br>$\color{#374151}{\text{Tắt máy}}$ |
| 1, `s`, `single` | $\color{RoyalBlue}{\text{Single user mode, no network (maintenance)}}$<br>$\color{#374151}{\text{Chế độ một người dùng, không mạng (bảo trì)}}$ |
| 2, 3, 4 | $\color{RoyalBlue}{\text{Multi-user mode (console and network login). 2 and 4 rarely used}}$<br>$\color{#374151}{\text{Đa người dùng (đăng nhập console và mạng). 2 và 4 ít dùng}}$ |
| 5 | $\color{RoyalBlue}{\text{Multi-user + graphical login (3 plus GUI)}}$<br>$\color{#374151}{\text{Đa người dùng + đăng nhập đồ họa (3 cộng GUI)}}$ |
| 6 | $\color{RoyalBlue}{\text{System restart}}$<br>$\color{#374151}{\text{Khởi động lại}}$ |

- $\color{RoyalBlue}{\text{Managed by }\texttt{/sbin/init}\text{. The runlevel is defined by a kernel parameter or }\texttt{/etc/inittab}\text{.}}$<br>$\color{#374151}{\text{Do }\texttt{/sbin/init}\text{ quản lý. Runlevel xác định bằng tham số kernel hoặc }\texttt{/etc/inittab}\text{.}}$
- $\color{RoyalBlue}{\text{Service scripts are in }\texttt{/etc/init.d/}\text{.}}$<br>$\color{#374151}{\text{Script dịch vụ nằm ở }\texttt{/etc/init.d/}\text{.}}$

### /etc/inittab

Format / Định dạng: `id:runlevels:action:process`

- $\color{RoyalBlue}{\text{}\texttt{id}\text{: name up to 4 characters.}}$<br>$\color{#374151}{\text{tên tối đa 4 ký tự.}}$
- $\color{RoyalBlue}{\text{}\texttt{runlevels}\text{: runlevels where the action applies.}}$<br>$\color{#374151}{\text{runlevel mà action áp dụng.}}$

| Action | Meaning |
|---|---|
| `boot` | $\color{RoyalBlue}{\text{Run during initialization (runlevels field ignored)}}$<br>$\color{#374151}{\text{Chạy lúc khởi tạo (bỏ qua trường runlevels)}}$ |
| `bootwait` | $\color{RoyalBlue}{\text{Like }\texttt{boot}\text{, init waits until it finishes}}$<br>$\color{#374151}{\text{Như }\texttt{boot}\text{, init chờ cho đến khi xong}}$ |
| `sysinit` | $\color{RoyalBlue}{\text{Run after initialization, regardless of runlevel}}$<br>$\color{#374151}{\text{Chạy sau khởi tạo, bất kể runlevel}}$ |
| `wait` | $\color{RoyalBlue}{\text{Run for the given runlevels, init waits until it finishes}}$<br>$\color{#374151}{\text{Chạy ở các runlevel đã cho, init chờ đến khi xong}}$ |
| `respawn` | $\color{RoyalBlue}{\text{Restart the process if it terminates}}$<br>$\color{#374151}{\text{Khởi động lại tiến trình nếu nó kết thúc}}$ |
| `ctrlaltdel` | $\color{RoyalBlue}{\text{Run when init receives SIGINT (Ctrl+Alt+Del)}}$<br>$\color{#374151}{\text{Chạy khi init nhận SIGINT (Ctrl+Alt+Del)}}$ |

- $\color{RoyalBlue}{\text{Default runlevel: }\texttt{id:x:initdefault:}\text{. }\textbf{Never 0 or 6}\text{ (would shut down / reboot right after boot).}}$<br>$\color{#374151}{\text{Runlevel mặc định: }\texttt{id:x:initdefault:}\text{. }\textbf{Không bao giờ là 0 hoặc 6}\text{ (sẽ tắt / reboot ngay sau khi boot).}}$
- $\color{RoyalBlue}{\text{After modifying }\texttt{/etc/inittab}\text{, run }\texttt{telinit q}\text{ (or }\texttt{Q}\text{) to reload (avoids a halt from a bad configuration).}}$<br>$\color{#374151}{\text{Sau khi sửa }\texttt{/etc/inittab}\text{, chạy }\texttt{telinit q}\text{ (hoặc }\texttt{Q}\text{) để nạp lại (tránh treo do cấu hình sai).}}$

Typical example / Ví dụ điển hình:

```
id:3:initdefault:
si::sysinit:/etc/init.d/rcS
~:S:wait:/sbin/sulogin
l0:0:wait:/etc/init.d/rc 0
l1:1:wait:/etc/init.d/rc 1
...
l6:6:wait:/etc/init.d/rc 6
ca::ctrlaltdel:/sbin/shutdown -r now
1:23:respawn:/sbin/getty tty1 VC linux
```

### Runlevel directories / Thư mục runlevel

- $\color{RoyalBlue}{\text{Each runlevel has }\texttt{/etc/rc0.d/}\text{, }\texttt{/etc/rc1.d/}\text{, }\texttt{/etc/rc2.d/}\text{, ...}}$<br>$\color{#374151}{\text{Mỗi runlevel có }\texttt{/etc/rc0.d/}\text{, }\texttt{/etc/rc1.d/}\text{, }\texttt{/etc/rc2.d/}\text{, ...}}$
- $\color{RoyalBlue}{\text{Files there are }\textbf{symbolic links}\text{ to the real scripts in }\texttt{/etc/init.d/}\text{.}}$<br>$\color{#374151}{\text{File trong đó là }\textbf{symbolic link}\text{ tới script thật trong }\texttt{/etc/init.d/}\text{.}}$
- $\color{RoyalBlue}{\text{First letter of the link name: }\texttt{K}\text{ = }\textbf{kill}\text{ (stop the service when entering the runlevel); }\texttt{S}\text{ = }\textbf{start}\text{ (start the service when entering the runlevel).}}$<br>$\color{#374151}{\text{Chữ đầu của tên link: }\texttt{K}\text{ = }\textbf{kill}\text{ (dừng dịch vụ khi vào runlevel); }\texttt{S}\text{ = }\textbf{start}\text{ (khởi động dịch vụ khi vào runlevel).}}$
- $\color{RoyalBlue}{\text{Example / Ví dụ: }\texttt{/etc/rc1.d/K90network}\text{: the network service is stopped when entering runlevel 1.}}$<br>$\color{#374151}{\text{dịch vụ network bị dừng khi vào runlevel 1.}}$

### Commands / Lệnh

| Command | Purpose |
|---|---|
| `runlevel` | $\color{RoyalBlue}{\text{Shows previous and current runlevel (}\texttt{N 3}\text{ = no change since boot, current 3)}}$<br>$\color{#374151}{\text{Hiện runlevel trước và hiện tại (}\texttt{N 3}\text{ = chưa đổi từ lúc boot, hiện tại là 3)}}$ |
| `telinit 1` / `telinit s` / `telinit S` | $\color{RoyalBlue}{\text{Change to runlevel 1}}$<br>$\color{#374151}{\text{Chuyển sang runlevel 1}}$ |
| `telinit 6` | $\color{RoyalBlue}{\text{Reboot}}$<br>$\color{#374151}{\text{Khởi động lại}}$ |
| `telinit q` | $\color{RoyalBlue}{\text{Reload }\texttt{/etc/inittab}\text{}}$<br>$\color{#374151}{\text{Nạp lại }\texttt{/etc/inittab}\text{}}$ |

## 3. systemd

$\color{RoyalBlue}{\text{Resources are }\textbf{units}\text{: name + type + configuration file. Example: }\texttt{httpd.service}\text{ (Red Hat), }\texttt{apache2.service}\text{ (Debian).}}$<br>$\color{#374151}{\text{Tài nguyên là }\textbf{unit}\text{: tên + loại + file cấu hình. Ví dụ: }\texttt{httpd.service}\text{ (Red Hat), }\texttt{apache2.service}\text{ (Debian).}}$

### Unit types (7) / 7 loại unit

| Type | Meaning |
|---|---|
| `service` | $\color{RoyalBlue}{\text{Most common; can be started, stopped, reloaded}}$<br>$\color{#374151}{\text{Phổ biến nhất; có thể start, stop, reload}}$ |
| `socket` | $\color{RoyalBlue}{\text{Filesystem or network socket; has a corresponding service loaded on request}}$<br>$\color{#374151}{\text{Socket file hoặc mạng; có service tương ứng, nạp khi có yêu cầu}}$ |
| `device` | $\color{RoyalBlue}{\text{Hardware device identified by the kernel (needs a udev rule)}}$<br>$\color{#374151}{\text{Thiết bị phần cứng kernel nhận diện (cần udev rule)}}$ |
| `mount` | $\color{RoyalBlue}{\text{Mount point definition (similar to an }\texttt{/etc/fstab}\text{ entry)}}$<br>$\color{#374151}{\text{Định nghĩa điểm mount (giống một dòng }\texttt{/etc/fstab}\text{)}}$ |
| `automount` | $\color{RoyalBlue}{\text{Mount point mounted automatically; has a corresponding mount unit}}$<br>$\color{#374151}{\text{Điểm mount tự động; có mount unit tương ứng}}$ |
| `target` | $\color{RoyalBlue}{\text{Group of other units managed as one}}$<br>$\color{#374151}{\text{Nhóm các unit khác, quản lý như một}}$ |
| `snapshot` | $\color{RoyalBlue}{\text{Saved state of the systemd manager (not on every distribution)}}$<br>$\color{#374151}{\text{Trạng thái đã lưu của systemd (không phải distro nào cũng có)}}$ |

### systemctl: units

| Command | Purpose |
|---|---|
| `systemctl start unit.service` | $\color{RoyalBlue}{\text{Start}}$<br>$\color{#374151}{\text{Khởi động}}$ |
| `systemctl stop unit.service` | $\color{RoyalBlue}{\text{Stop}}$<br>$\color{#374151}{\text{Dừng}}$ |
| `systemctl restart unit.service` | $\color{RoyalBlue}{\text{Restart}}$<br>$\color{#374151}{\text{Khởi động lại}}$ |
| `systemctl status unit.service` | $\color{RoyalBlue}{\text{State (running or not)}}$<br>$\color{#374151}{\text{Trạng thái (đang chạy hay không)}}$ |
| `systemctl is-active unit.service` | $\color{RoyalBlue}{\text{}\texttt{active}\text{ if running, else }\texttt{inactive}\text{}}$<br>$\color{#374151}{\text{}\texttt{active}\text{ nếu đang chạy, ngược lại }\texttt{inactive}\text{}}$ |
| `systemctl enable unit.service` | $\color{RoyalBlue}{\text{Load at system initialization}}$<br>$\color{#374151}{\text{Nạp khi khởi tạo hệ thống}}$ |
| `systemctl disable unit.service` | $\color{RoyalBlue}{\text{Do not start with the system}}$<br>$\color{#374151}{\text{Không chạy cùng hệ thống}}$ |
| `systemctl is-enabled unit.service` | $\color{RoyalBlue}{\text{Check if it starts with the system (}\texttt{\$?}\text{ 0 = yes, 1 = no; newer versions print }\texttt{enabled}\text{)}}$<br>$\color{#374151}{\text{Kiểm tra có chạy cùng hệ thống không (}\texttt{\$?}\text{ 0 = có, 1 = không; bản mới in }\texttt{enabled}\text{)}}$ |
| `systemctl list-unit-files` | $\color{RoyalBlue}{\text{All available units and whether enabled at boot}}$<br>$\color{#374151}{\text{Mọi unit có sẵn và có bật lúc boot hay không}}$ |
| `systemctl list-units` | $\color{RoyalBlue}{\text{Active units (or active in this session)}}$<br>$\color{#374151}{\text{Unit đang hoạt động (hoặc đã hoạt động trong phiên này)}}$ |

- $\color{RoyalBlue}{\text{Filter by type: }\texttt{--type=service}\text{ or }\texttt{--type=target}\text{.}}$<br>$\color{#374151}{\text{Lọc theo loại: }\texttt{--type=service}\text{ hoặc }\texttt{--type=target}\text{.}}$
- $\color{RoyalBlue}{\text{If only one unit has the name, the suffix can be dropped (}\texttt{httpd}\text{).}}$<br>$\color{#374151}{\text{Nếu chỉ một unit mang tên đó, có thể bỏ hậu tố (}\texttt{httpd}\text{).}}$
- $\color{RoyalBlue}{\text{Unit files: }\texttt{/lib/systemd/system/}\text{ (also }\texttt{/usr/lib/systemd/}\text{), local config in }\texttt{/etc/systemd/}\text{.}}$<br>$\color{#374151}{\text{File unit: }\texttt{/lib/systemd/system/}\text{ (cũng }\texttt{/usr/lib/systemd/}\text{), cấu hình cục bộ ở }\texttt{/etc/systemd/}\text{.}}$

### systemctl: targets

- $\color{RoyalBlue}{\text{}\texttt{multi-user.target}\text{ is similar to runlevel 3.}}$<br>$\color{#374151}{\text{}\texttt{multi-user.target}\text{ tương tự runlevel 3.}}$
- $\color{RoyalBlue}{\text{Corresponding targets: }\texttt{runlevel0.target}\text{ ... }\texttt{runlevel6.target}\text{.}}$<br>$\color{#374151}{\text{Target tương ứng: }\texttt{runlevel0.target}\text{ ... }\texttt{runlevel6.target}\text{.}}$
- $\color{RoyalBlue}{\text{systemd does }\textbf{not}\text{ use }\texttt{/etc/inittab}\text{.}}$<br>$\color{#374151}{\text{systemd }\textbf{không}\text{ dùng }\texttt{/etc/inittab}\text{.}}$

| Command | Purpose |
|---|---|
| `systemctl isolate multi-user.target` | $\color{RoyalBlue}{\text{Switch to a target now}}$<br>$\color{#374151}{\text{Chuyển sang target ngay}}$ |
| `systemctl set-default multi-user.target` | $\color{RoyalBlue}{\text{Change default target}}$<br>$\color{#374151}{\text{Đổi target mặc định}}$ |
| `systemctl get-default` | $\color{RoyalBlue}{\text{Show default target (e.g. }\texttt{graphical.target}\text{)}}$<br>$\color{#374151}{\text{Xem target mặc định}}$ |

- $\color{RoyalBlue}{\text{Default target can also be set by the kernel parameter }\texttt{systemd.unit=multi-user.target}\text{, or by the symbolic link }\texttt{/etc/systemd/system/default.target}\text{.}}$<br>$\color{#374151}{\text{Target mặc định cũng đặt được bằng tham số kernel }\texttt{systemd.unit=multi-user.target}\text{, hoặc bằng symbolic link }\texttt{/etc/systemd/system/default.target}\text{.}}$
- $\color{RoyalBlue}{\text{Default target must never be }\texttt{shutdown.target}\text{ (= runlevel 0).}}$<br>$\color{#374151}{\text{Target mặc định không bao giờ là }\texttt{shutdown.target}\text{ (= runlevel 0).}}$

### Power events / Sự kiện nguồn

- $\color{RoyalBlue}{\text{}\texttt{systemctl suspend}\text{: low power mode, data kept in memory.}}$<br>$\color{#374151}{\text{chế độ tiết kiệm điện, dữ liệu giữ trong bộ nhớ.}}$
- $\color{RoyalBlue}{\text{}\texttt{systemctl hibernate}\text{: memory copied to disk, state recoverable after power off.}}$<br>$\color{#374151}{\text{chép bộ nhớ ra đĩa, khôi phục được trạng thái sau khi tắt nguồn.}}$
- $\color{RoyalBlue}{\text{Actions defined in }\texttt{/etc/systemd/logind.conf}\text{ or }\texttt{/etc/systemd/logind.conf.d/}\text{.}}$<br>$\color{#374151}{\text{Hành động định nghĩa trong }\texttt{/etc/systemd/logind.conf}\text{ hoặc }\texttt{/etc/systemd/logind.conf.d/}\text{.}}$
- $\color{RoyalBlue}{\text{Works only if no other power manager runs (like }\textbf{acpid}\text{). }\texttt{acpid}\text{ is the main power manager for Linux and allows finer actions (lid close, low battery, charging level).}}$<br>$\color{#374151}{\text{Chỉ hoạt động khi không có trình quản lý nguồn khác (như }\textbf{acpid}\text{). }\texttt{acpid}\text{ là trình quản lý nguồn chính của Linux, cho phép tinh chỉnh hành động (đóng nắp, pin yếu, mức sạc).}}$

## 4. Upstart

- $\color{RoyalBlue}{\text{Scripts in }\texttt{/etc/init/}\text{.}}$<br>$\color{#374151}{\text{Script ở }\texttt{/etc/init/}\text{.}}$
- $\color{RoyalBlue}{\text{}\texttt{initctl list}\text{: services, state and PID.}}$<br>$\color{#374151}{\text{dịch vụ, trạng thái và PID.}}$
- $\color{RoyalBlue}{\text{Independent commands per action: }\texttt{start tty6}\text{, }\texttt{status tty6}\text{, }\texttt{stop tty6}\text{.}}$<br>$\color{#374151}{\text{Lệnh riêng cho mỗi hành động.}}$
- $\color{RoyalBlue}{\text{Does not use }\texttt{/etc/inittab}\text{, but }\texttt{runlevel}\text{ and }\texttt{telinit}\text{ still work.}}$<br>$\color{#374151}{\text{Không dùng }\texttt{/etc/inittab}\text{, nhưng }\texttt{runlevel}\text{ và }\texttt{telinit}\text{ vẫn dùng được.}}$
- $\color{RoyalBlue}{\text{Ubuntu moved from Upstart to systemd in 2015.}}$<br>$\color{#374151}{\text{Ubuntu chuyển từ Upstart sang systemd năm 2015.}}$

## 5. Shutdown and restart / Tắt và khởi động lại

### shutdown

```
shutdown [option] time [message]
```

- $\color{RoyalBlue}{\text{Notifies logged-in users and prevents new logins. Acts as an intermediary to SysV or systemd.}}$<br>$\color{#374151}{\text{Thông báo người dùng đang đăng nhập và chặn đăng nhập mới. Là trung gian tới SysV hoặc systemd.}}$
- $\color{RoyalBlue}{\text{Processes receive }\textbf{SIGTERM}\text{, then }\textbf{SIGKILL}\text{, then the system shuts down or changes runlevel.}}$<br>$\color{#374151}{\text{Tiến trình nhận }\textbf{SIGTERM}\text{, rồi }\textbf{SIGKILL}\text{, sau đó hệ thống tắt hoặc đổi runlevel.}}$
- $\color{RoyalBlue}{\text{Without }\texttt{-h}\text{ or }\texttt{-r}\text{, the system goes to }\textbf{runlevel 1}\text{ (single user).}}$<br>$\color{#374151}{\text{Không có }\texttt{-h}\text{ hay }\texttt{-r}\text{, hệ thống chuyển sang }\textbf{runlevel 1}\text{ (single user).}}$
- $\color{RoyalBlue}{\text{}\texttt{time}\text{ (required): }\texttt{hh:mm}\text{, }\texttt{+m}\text{ (minutes from now), }\texttt{now}\text{ or }\texttt{+0}\text{.}}$<br>$\color{#374151}{\text{}\texttt{time}\text{ (bắt buộc): }\texttt{hh:mm}\text{, }\texttt{+m}\text{ (số phút từ bây giờ), }\texttt{now}\text{ hoặc }\texttt{+0}\text{.}}$
- $\color{RoyalBlue}{\text{}\texttt{message}\text{: warning text sent to all terminals.}}$<br>$\color{#374151}{\text{nội dung cảnh báo gửi tới mọi terminal.}}$
- $\color{RoyalBlue}{\text{}\texttt{shutdown -c}\text{: cancel a scheduled shutdown/reboot.}}$<br>$\color{#374151}{\text{hủy lệnh tắt/reboot đã hẹn.}}$
- $\color{RoyalBlue}{\text{SysV: option }\texttt{-a}\text{ on the }\texttt{ctrlaltdel}\text{ line of }\texttt{/etc/inittab}\text{ limits Ctrl+Alt+Del to users listed in }\texttt{/etc/shutdown.allow}\text{.}}$<br>$\color{#374151}{\text{SysV: tùy chọn }\texttt{-a}\text{ ở dòng }\texttt{ctrlaltdel}\text{ trong }\texttt{/etc/inittab}\text{ giới hạn Ctrl+Alt+Del cho user có trong }\texttt{/etc/shutdown.allow}\text{.}}$

### systemctl

- $\color{RoyalBlue}{\text{}\texttt{systemctl reboot}\text{: restart.}}$<br>$\color{#374151}{\text{khởi động lại.}}$
- $\color{RoyalBlue}{\text{}\texttt{systemctl poweroff}\text{: turn off.}}$<br>$\color{#374151}{\text{tắt máy.}}$
- $\color{RoyalBlue}{\text{Both need root. Some distributions link }\texttt{poweroff}\text{ and }\texttt{reboot}\text{ to }\texttt{systemctl}\text{.}}$<br>$\color{#374151}{\text{Cả hai cần root. Một số distro liên kết }\texttt{poweroff}\text{ và }\texttt{reboot}\text{ tới }\texttt{systemctl}\text{.}}$

### wall

- $\color{RoyalBlue}{\text{Sends a message to the terminals of all logged-in users (message as argument or from a file).}}$<br>$\color{#374151}{\text{Gửi thông báo tới terminal của mọi người dùng đang đăng nhập (nội dung là tham số hoặc từ file).}}$
- $\color{RoyalBlue}{\text{Use it to warn users before changing to single-user mode or other major events.}}$<br>$\color{#374151}{\text{Dùng để cảnh báo trước khi chuyển sang single-user hoặc sự kiện lớn khác.}}$

## 6. Exercises 101.3 / Bài tập 101.3

### Guided Exercises / Bài tập có hướng dẫn

$\color{RoyalBlue}{\text{}\textbf{1.}\text{ How could }\texttt{telinit}\text{ be used to reboot the system?}}$<br>$\color{#374151}{\text{Dùng }\texttt{telinit}\text{ để reboot thế nào?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{telinit 6}\text{ changes to runlevel 6, i.e. reboots.}}$<br>$\color{#374151}{\text{}\texttt{telinit 6}\text{ chuyển sang runlevel 6, tức là reboot.}}$

$\color{RoyalBlue}{\text{}\textbf{2.}\text{ What happens to the services of }\texttt{/etc/rc1.d/K90network}\text{ when the system enters runlevel 1?}}$<br>$\color{#374151}{\text{Dịch vụ của }\texttt{/etc/rc1.d/K90network}\text{ thế nào khi vào runlevel 1?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ Because of the letter }\texttt{K}\text{, the related services will be stopped.}}$<br>$\color{#374151}{\text{Do chữ }\texttt{K}\text{, các dịch vụ liên quan sẽ bị dừng.}}$

$\color{RoyalBlue}{\text{}\textbf{3.}\text{ Using }\texttt{systemctl}\text{, how to verify if }\texttt{sshd.service}\text{ is running?}}$<br>$\color{#374151}{\text{Dùng }\texttt{systemctl}\text{ kiểm tra }\texttt{sshd.service}\text{ đang chạy thế nào?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{systemctl status sshd.service}\text{ or }\texttt{systemctl is-active sshd.service}\text{}}$<br>$\color{#374151}{\text{}\texttt{systemctl status sshd.service}\text{ hoặc }\texttt{systemctl is-active sshd.service}\text{}}$

$\color{RoyalBlue}{\text{}\textbf{4.}\text{ Which command enables }\texttt{sshd.service}\text{ at system initialization?}}$<br>$\color{#374151}{\text{Lệnh nào bật }\texttt{sshd.service}\text{ khi khởi tạo hệ thống?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{systemctl enable sshd.service}\text{, executed by root.}}$<br>$\color{#374151}{\text{}\texttt{systemctl enable sshd.service}\text{, chạy bằng root.}}$

### Explorational Exercises / Bài tập mở rộng

$\color{RoyalBlue}{\text{}\textbf{1.}\text{ SysV: default runlevel in }\texttt{/etc/inittab}\text{ is 3, but the system always starts in runlevel 1. Probable cause?}}$<br>$\color{#374151}{\text{SysV: runlevel mặc định trong }\texttt{/etc/inittab}\text{ là 3 nhưng hệ thống luôn vào runlevel 1. Nguyên nhân có thể?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The parameters }\texttt{1}\text{ or }\texttt{S}\text{ may be present in the kernel's parameter list.}}$<br>$\color{#374151}{\text{Tham số }\texttt{1}\text{ hoặc }\texttt{S}\text{ có thể đang nằm trong danh sách tham số kernel.}}$

$\color{RoyalBlue}{\text{}\textbf{2.}\text{ On systemd systems }\texttt{/sbin/init}\text{ is a symbolic link to what?}}$<br>$\color{#374151}{\text{Trên hệ thống systemd, }\texttt{/sbin/init}\text{ là symbolic link tới đâu?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The main systemd binary: }\texttt{/lib/systemd/systemd}\text{.}}$<br>$\color{#374151}{\text{File thực thi chính của systemd: }\texttt{/lib/systemd/systemd}\text{.}}$

$\color{RoyalBlue}{\text{}\textbf{3.}\text{ How can the default system target be verified in systemd?}}$<br>$\color{#374151}{\text{Kiểm tra target mặc định trong systemd thế nào?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ The symbolic link }\texttt{/etc/systemd/system/default.target}\text{ points to the default target unit file. }\texttt{systemctl get-default}\text{ can also be used.}}$<br>$\color{#374151}{\text{Symbolic link }\texttt{/etc/systemd/system/default.target}\text{ trỏ tới unit file của target mặc định. Cũng có thể dùng }\texttt{systemctl get-default}\text{.}}$

$\color{RoyalBlue}{\text{}\textbf{4.}\text{ How can a reboot scheduled with }\texttt{shutdown}\text{ be canceled?}}$<br>$\color{#374151}{\text{Hủy lệnh reboot đã hẹn bằng }\texttt{shutdown}\text{ thế nào?}}$
$\color{RoyalBlue}{\text{}\textbf{A:}\text{ }\texttt{shutdown -c}\text{}}$<br>$\color{#374151}{\text{}\texttt{shutdown -c}\text{}}$

---

# Quick review / Ôn nhanh

| Item | Use |
|---|---|
| `lspci`, `lsusb` | $\color{RoyalBlue}{\text{List PCI / USB devices (}\texttt{-s}\text{, }\texttt{-v}\text{, }\texttt{-k}\text{, }\texttt{-t}\text{, }\texttt{-d}\text{)}}$<br>$\color{#374151}{\text{Liệt kê thiết bị PCI / USB}}$ |
| `lsmod`, `modprobe`, `modinfo` | $\color{RoyalBlue}{\text{Loaded modules, load/unload (}\texttt{-r}\text{), module info (}\texttt{-p}\text{)}}$<br>$\color{#374151}{\text{Module đang nạp, nạp/gỡ, thông tin module}}$ |
| `/proc/cpuinfo`, `/proc/interrupts`, `/proc/ioports`, `/proc/dma` | $\color{RoyalBlue}{\text{Hardware info}}$<br>$\color{#374151}{\text{Thông tin phần cứng}}$ |
| `/sys`, `/dev`, `/etc/udev/rules.d/` | $\color{RoyalBlue}{\text{sysfs, device files, udev rules}}$<br>$\color{#374151}{\text{sysfs, file thiết bị, rule udev}}$ |
| `/etc/modprobe.d/*.conf` | $\color{RoyalBlue}{\text{Module options and blacklist}}$<br>$\color{#374151}{\text{Tùy chọn module và blacklist}}$ |
| `/etc/default/grub` + `grub-mkconfig -o /boot/grub/grub.cfg` | $\color{RoyalBlue}{\text{Persistent kernel parameters}}$<br>$\color{#374151}{\text{Tham số kernel cố định}}$ |
| `/proc/cmdline` | $\color{RoyalBlue}{\text{Kernel parameters of the current boot}}$<br>$\color{#374151}{\text{Tham số kernel của lần boot hiện tại}}$ |
| `dmesg`, `journalctl -b`, `journalctl -D` | $\color{RoyalBlue}{\text{Boot messages}}$<br>$\color{#374151}{\text{Thông báo boot}}$ |
| `/etc/inittab`, `telinit`, `runlevel` | $\color{RoyalBlue}{\text{SysV runlevels}}$<br>$\color{#374151}{\text{Runlevel SysV}}$ |
| `/etc/rcN.d/` (K / S), `/etc/init.d/` | $\color{RoyalBlue}{\text{SysV scripts}}$<br>$\color{#374151}{\text{Script SysV}}$ |
| `systemctl` (`isolate`, `set-default`, `get-default`) | $\color{RoyalBlue}{\text{systemd targets and units}}$<br>$\color{#374151}{\text{Target và unit của systemd}}$ |
| `/etc/systemd/system/default.target` | $\color{RoyalBlue}{\text{Default target link}}$<br>$\color{#374151}{\text{Link target mặc định}}$ |
| `shutdown`, `shutdown -c`, `wall` | $\color{RoyalBlue}{\text{Shutdown, cancel, warn users}}$<br>$\color{#374151}{\text{Tắt máy, hủy, cảnh báo người dùng}}$ |
| `initctl`, `start`, `stop`, `status` | Upstart |

