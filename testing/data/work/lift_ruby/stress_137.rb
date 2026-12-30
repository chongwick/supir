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
def inner_9(*)
    return "caf\u{e9} \u{2603}"
    begin
        v67 = 5
        v67 = (v67 - 1 rescue __js_op(:-, v67, 1))
    end while (v67 > 0 rescue __js_op(:>, v67, 0))
end
def inner()
    return "text\n\"q\" $x \#{y}"
end
v2 = Float::INFINITY
def late_1(v7 = nil, *v8)
    v12 = inner_9()
    return v12
    def late_22(v28 = nil, *v29)
        v33 = inner()
        return v33
    end
end
v4 = late_1(1.5)
puts(v4)
v2 = Float::EPSILON
v33 = inner()
puts(v33)
v7 = nil
v16 = [10, v7]
v20 = late_1(*v16)
puts(v20)
