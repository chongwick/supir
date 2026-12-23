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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v29 = nil
v15 = nil
v26 = nil
v5 = [1, 3, 3, 4]
v6 = nil
v7 = (-0.0)
v8 = ("A" * 65536)
v9 = v5
v6, v7, *v8 = *v5
v44 = 4
v44, v6 = *10
while __js_true((v29 = __js_try(:-, (v26 = 0), (v15 = 10))))
    v47 = nil
    v42 = 0
    v42 = (v42.nil? ? v47 : v42)
    if __js_true(v42)
        next
    else
    end
    v26 = (v26 + 1 rescue __num(v26) + 1)
end
puts(1, v7, v29)
v46 = proc do |v47|
    v36 = (0 > 3)
    if v36
        break
        redo
    end
    if v9
        next 0
    end
    v42 = (v42.nil? ? v47 : v42)
end
