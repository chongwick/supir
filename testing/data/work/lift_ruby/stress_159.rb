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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v3 = nil
v1 = 0
Object.define_method(:f_2) do |*|
    v1 = 5
    v6 = v3.call()
    return v6
end
return
return
while true
    puts("none")
    v23 = nil
    v32 = (2 < v23 rescue __js_op(:<, 2, v23))
    break unless v32
    break
    v29 = 0
    v34 = (v29 == v1)
    if v34
        v8 = f_2()
        if __js_true(v8)
            while true
                puts("a")
                v15 = nil
                v27 = (0 * v15)
                break unless __js_true(v27)
                v24 = 0
                v24 = (v24 + 1 rescue __num(v24) + 1)
                v24 = (v24 + 1 rescue __num(v24) + 1)
            end
            break
        end
        next
    end
    v29 = (v29 + 1 rescue __num(v29) + 1)
end
puts("a")
v15 = nil
puts("none")
v23 = nil
v3 = ->(*) do
    return v1
end
v8 = f_2()
puts(v1)
