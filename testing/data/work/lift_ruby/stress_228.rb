def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
v2 = nil
v16 = [v2, 2]
puts(v16)
v18 = nil
puts(v18)
Object.define_method(:late) do |v7, *v8|
    v24 = 0
    while true
        redo
        break unless __js_true(1)
        while true
        if __php_true(v8)
            break
        end
        v10 = (v7 + v2 rescue __js_op(:+, v7, v2))
        v20 = late(*v24)
        v22 = (v20 + v10 rescue __js_op(:+, v20, v10))
        break
        break
        end
        next
        v27 = v22
        v22 = (v22 + 1 rescue __num(v22) + 1)
    end
    Object.define_method(:inner) do
        puts(v22)
        v33 = nil
        v4 = late(v33)
        v17 = v16.map(&method(:late))
        v26 = (v17 + v27 rescue __js_op(:+, v17, v27))
        v29 = (v4 % v26 rescue __js_op(:%, v4, v26))
        return v29
    end
    v12 = inner()
    return v12
    return
end
v2 = 10
v24 = 0
v20 = late(*v24)
puts(v20)
