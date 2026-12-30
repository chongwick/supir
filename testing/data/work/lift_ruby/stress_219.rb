def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def gen_113(*)
    v115 = nil
    v117 = nil
    v120 = nil
end
v73 = (12 ^ 5)
v87 = (+12)
puts(v87)
v88 = nil
sw_2 = case v73
when v88 then 0
else 1
end
while true
    if sw_2 <= 0
        puts("b")
        break
        while true
            v18 = [1, 2, 3]
            v19 = v18.shift()
            v22 = v19
            if v22
                v22 = (v19 <= 3)
            end
            break unless v22
            puts(v19)
        end
    end
    if sw_2 <= 1
        v121 = gen_113()
        for v123 in __values(v121)
            puts("a")
            puts(v123)
        end
        puts("none")
    end
    break
end
v1 = "b"
