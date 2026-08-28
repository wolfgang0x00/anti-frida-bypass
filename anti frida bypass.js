//anti frida bypass
const libc = Process.getModuleByName("libc.so");
const strstr = libc.getExportByName("strstr");
Interceptor.attach(strstr, {
    onEnter: function (args) {
        this.haystack = args[0];
        this.needle = args[1];
        this.frida = false;
        const haystack = this.haystack.readUtf8String();
        const needle = this.needle.readUtf8String();
        if (haystack.indexOf("frida") !== -1 || haystack.indexOf("xposed") !== -1) {
            this.frida = true;
        }
    },
    onLeave: function (retval) {
        if (this.frida) {
            retval.replace(ptr(0));
        }
    }
});