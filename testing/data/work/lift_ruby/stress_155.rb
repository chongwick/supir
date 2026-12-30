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
v23 = ("A" * 65536)
puts(v23)
v31 = nil
puts("text\n\"q\" $x \#{y}", v23, 0, (-7), (-0.0), v31, 0, "text\n\"q\" $x \#{y}", (-0.0), 1208925819614629174706176, false, false, nil)
puts(1208925819614629174706176)
v16 = nil
v17 = 9223372036854775807
v18 = (-9223372036854775808)
v19 = Float::MAX
while true
    break
    v21 = (-9223372036854775808)
    v25 = (v21 - v16 rescue __js_op(:-, v21, v16))
    break
    break unless __js_true("caf\u{e9} \u{2603}")
end
v20 = Float::EPSILON
v21 = (-9223372036854775808)
v22 = ""
v24 = []
