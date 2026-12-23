def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
v63 = nil
v1 = 0
v2 = 0
while true
    v18 = (v1 == (-Float::INFINITY))
    if v18
        redo
    end
    v5 = (v2 < 3)
    break unless v5
    break
    begin
        v1 = (v1 + 1 rescue __num(v1) + 1)
        v9 = (v1 < 3)
        if v9
            v48 = proc do |v49|
                puts(0, 0)
                v43 = nil
                puts(v43)
                v72 = nil
                v51 = (v72 == v9)
                if v51
                    next 0
                end
                v44 = 0
                v44 = (v44 * v49)
            end
            v12 = StandardError.new("again")
            raise(v12)
        end
    rescue StandardError => v15
        retry
    end
    v1 += 1
end
while true
    v38 = (0 > 3)
    if v38
        v63 = proc do |v64|
            v65 = (v64 * v63)
            next v65
        end
        break
    end
    v49 = nil
    break unless __js_true(v49)
    if __js_true(v15)
        next
    end
    v28 = 0
    v28 = (v28 + 1 rescue __num(v28) + 1)
end
puts(v1)
