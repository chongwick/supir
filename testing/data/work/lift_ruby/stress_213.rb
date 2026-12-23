def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __js_or(left, right)
    __js_true(left) ? left : right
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
v1 = 0
begin
    v10 = 0
    v10 += 1
rescue StandardError => v38
end
v2 = 0
while true
    break
    redo
    v27 = (0 == 4)
    if v27
        redo
    end
    break unless __js_true(v1)
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v7 = v1
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
while true
    v18 = (0 < 3)
    if v18
        v21 = StandardError.new("again")
        raise(v21)
    end
    v14 = (0 < 9223372036854775807)
    break unless v14
    v20 = "again"
    v20 += 1
end
v5 = __js_or(v2, true)
puts(v5, 0)
