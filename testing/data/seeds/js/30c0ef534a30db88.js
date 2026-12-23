samples = []
for (i=0; i <= testLoopCount; i++) {
    samples[i] = i
}
for (i=1; i <= 20; i++) {
    //print("ITERATION", i)
    //$vm.gc()
    samples.forEach(function () {})
}
