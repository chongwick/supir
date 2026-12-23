def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v5 = [1, 2, 3, 4]
for v7 in __values(v5)
    sw_8 = case v7
    when 1 then 0
    when 2 then 1
    else 2
    end
    while true
        if sw_8 <= 0
            v12 = (v7 == 1)
            if v12
                break
            end
            puts("never")
        end
        if sw_8 <= 1
            puts("two")
            brk_6 = true
            break
        end
        break
    end
    if brk_6
        brk_6 = false
        break
    end
    puts("after")
end
