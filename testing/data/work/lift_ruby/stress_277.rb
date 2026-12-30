def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
def inner()
    v41 = nil
    v44 = (v41 + 10 rescue __js_op(:+, v41, 10))
    return v44
end
v1 = 0
v4 = (1..4)
v6 = nil
v13 = v4.each(&v6)
def twice()
    v16 = yield(1)
    v20 = proc do |v21|
        v1 = 0
        v22 = (v21 * v1)
        next v22
        Object.define_method(:late_35) do |v41 = nil, *v42|
            v5 = proc do |v6|
                v8 = __ushr(v6, 2)
                if v8
                    return
                    next 0
                end
                break
                v1 = (v1 + Float::MAX)
            end
            v46 = inner()
            return v46
        end
    end
    v18 = yield(2)
    return v18
end
v24 = twice(&0)
puts(v24)
v26 = :ok?
puts(v26)
puts(2)
v32 = ("a"...Float::MAX)
puts(v32)
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
