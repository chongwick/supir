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
v25 = nil
v2 = nil
v30 = nil
puts(0, Float::INFINITY, (-0.0), 1.5, (-0.0), Float::INFINITY, Float::NAN, "text\n\"q\" $x \#{y}", "caf\u{e9} \u{2603}", "\x00\xFF".b, true, false, "a")
while __js_try(:<, (v30 = 0), (v2 = Float::INFINITY))
    v40 = (0 > "a" rescue __js_op(:>, 0, "a"))
    if v40
        break
        while __js_try(:<, (v25 = 0), 6)
            v55 = 9
            v55 = (v55 + 1 rescue __num(v55) + 1)
            v25 = (v25 - 1 rescue __num(v25) - 1)
        end
    end
    if __js_true(Float::INFINITY)
        next
    else
    end
    v30 = (v30 + 1 rescue __num(v30) + 1)
    next
end
puts(1208925819614629174706176)
v17 = 9223372036854775807
v18 = (-9223372036854775808)
v19 = Float::MAX
v20 = Float::EPSILON
v21 = (-Float::INFINITY)
v22 = ""
v23 = []
v24 = []
