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
    when 2 then 2
    when 3 then 3
    else 1
    end
    while true
        if sw_8 <= 0
            puts("one")
        end
        if sw_8 <= 1
            puts("other")
        end
        if sw_8 <= 2
            puts("two")
            break
        end
        if sw_8 <= 3
            v24 = (v7 == 3)
            if v24
                nxt_6 = true
                break
            end
            puts("never")
        end
        break
    end
    if nxt_6
        nxt_6 = false
        next
    end
    puts("after")
end
