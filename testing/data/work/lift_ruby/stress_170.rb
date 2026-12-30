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
v1 = nil
Object.define_method(:f_2) do |*|
    v1 = 5
    return 20
end
v1 = 0
v8 = f_2()
v3 = ->(*) do
    v46 = 0
    while true
        v14 = proc do |v15|
            v17 = (v15 == 2)
            if v17
                next 0
            end
            v37 = /^a.*z$/m
            puts(v37)
            v38 = nil
            v10 = (v38 + v15)
        end
        v29 = proc do |v30|
            next ("A" * 65536)
        end
        v51 = (v14 % v29 rescue __js_op(:%, v14, v29))
        if __js_true(v51)
            next
        end
        v15 = nil
        v48 = (v15 < 20 rescue __js_op(:<, v15, 20))
        break unless v48
        v44 = 0
        v44 = (v44 & v46 rescue __js_op(:&, v44, v46))
        (v46 += 1)
    end
    v14 = proc do |v15|
        v17 = (v15 == 2)
        if v17
            next 0
        end
        v37 = /^a.*z$/m
        puts(v37)
        v38 = nil
        v10 = (v38 + v15)
    end
    return v1
end
puts(v1)
def twice()
    v35 = :ok?
    v25 = yield(v35)
    v27 = yield(20)
    return v27
end
