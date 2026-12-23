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
v26 = 0
v28 = (v26 < v26 rescue __js_op(:<, v26, v26))
v22 = ""
puts(0, 1208925819614629174706176, Float::MAX, 1.5, (-0.0), Float::INFINITY, Float::NAN, v23, v28, 2, true, "text\n\"q\" $x \#{y}", v22)
puts([])
v17 = 9223372036854775807
v18 = (-9223372036854775808)
v26 = 0
while v28
    puts(v26)
    redo
    v26 = ((-0.0) + 2)
    next
end
v19 = Float::MAX
v20 = (-9223372036854775808)
v21 = (-Float::INFINITY)
v24 = []
