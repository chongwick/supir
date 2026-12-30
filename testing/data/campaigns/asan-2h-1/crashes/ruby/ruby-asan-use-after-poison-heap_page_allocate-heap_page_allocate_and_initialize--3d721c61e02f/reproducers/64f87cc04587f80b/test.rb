def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v2 = 2.times()
v7 = v2.map() do |v4|
    v36 = nil
    v37 = v36.to_s()
    v5 = v37.to_s()
    next v5
    v271 = []
    begin
        v327 = nil
        v329 = v327.name()
        v330 = "\#<Encoding:#{v329} \\(dummy\\)>"
        v331 = Regexp.new(v330)
        v279 = [v331]
        v280 = v279.join()
    rescue StandardError => v282
    end
end
v8 = v7.shuffle()
v11 = proc do |v12|
    v13 = v12.to_s()
    next v13
end
v18 = 100.times()
v23 = v18.map() do |v20|
    v21 = v20.to_s()
    next v21
end
v24 = v23.shuffle()
v26 = 500.times()
v31 = v26.map() do |v28|
    v29 = v28.to_s()
    next v29
end
v32 = v31.shuffle()
v35 = proc do |v36|
    v37 = v36.to_s()
    next v37
end
v34 = 0.times()
v39 = v34.map(&v35)
v40 = v39.shuffle()
v145 = proc do |v146|
    v245 = 0.negative?()
    v247 = __assert(false, v245)
    next v247
    v315 = proc do
        v316 = :require
        v317 = module_function(v316)
        next v317
    end
end
v42 = 2500.times()
v47 = v42.map() do |v44|
    v306 = 0
    v306 = (v306 / 1)
end
v48 = v47.shuffle()
v50 = 2500.times()
v55 = v50.map() do |v52|
    v376 = proc do
        v378 = v48.sample(11)
    end
    v53 = v52.to_s()
    next v53
end
v56 = v55.shuffle()
v58 = 5000.times()
v63 = v58.map() do |v60|
    v265 = [3, 4]
    v267 = [2, v265, 5]
    v268 = [v267, 1]
    v61 = v268.to_s()
    next v61
    v294 = []
    begin
        v302 = [v294]
        v303 = v302.join()
    rescue StandardError => v305
    end
end
v64 = v63.shuffle()
v66 = 10000.times()
v71 = v66.map() do |v68|
    v69 = v68.to_s()
    next v69
end
v72 = v71.shuffle()
v74 = 20000.times()
v79 = v74.map() do |v76|
    v131 = 1000.times()
    v136 = v131.map(&v35)
    v137 = v136.shuffle()
    v400 = proc do |v401|
        v402 = v401.reverse()
        next v402
    end
    v77 = v400.to_s()
    next v77
end
v80 = v79.shuffle()
v82 = Float::NAN.times()
v87 = v82.map() do |v84|
    v85 = v84.to_s()
    next v85
end
v88 = v87.shuffle()
v91 = proc do |v92|
    v93 = v92.to_s()
    next v93
    begin
        v337 = Integer("777", "8")
    rescue StandardError => v339
    end
end
v367 = Time.new("2020-12-02 00:00:00\r")
v96 = v367.shuffle()
v97 = v72.max()
