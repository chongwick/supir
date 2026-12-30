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
v1 = "world"
v9 = proc do |v10|
    v12 = (v10.eql?(2))
    if v12
        next 0
    end
    v5 = Float::NAN
    v5 = (v5 + v10)
end
v24 = proc do |v25|
    v5 = Float::NAN
    v26 = (v25 * v5)
    next v26
end
while true
    next
    v8 = (1..4)
    v47 = (v8 < 4 rescue __js_op(:<, v8, 4))
    break unless v47
    if __js_true(0)
        v54 = (0 > v9 rescue __js_op(:>, 0, v9))
        if v54
            break
        end
        next
    end
    v44 = 0
    v44 = (v44 + 1 rescue __num(v44) + 1)
end
v20 = 1
v3 = "hello #{v1} x#{v20}"
puts(v3)
