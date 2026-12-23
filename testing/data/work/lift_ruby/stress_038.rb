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
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v29 = nil
v24 = nil
Object.define_method(:run_25) do |*|
    return 1
    begin
        v65 = Float::NAN
        v65 += 1
        v73 = (v24 < 3 rescue __js_op(:<, v24, 3))
        if v73
            v76 = StandardError.new(0)
            raise(v76)
        end
    rescue StandardError => v102
    end
end
def gen_53(*)
    v55 = nil
    v57 = nil
    v60 = nil
end
Object.define_method(:hot_1) do |v3 = nil, *, **v2|
    v61 = gen_53()
    for v63 in __values(v61)
        puts(v63)
    end
    begin
        v31 = 0
        v31 += 1
        v69 = (0 < method(:hot_1))
        v39 = (method(:hot_1) < v69)
        if v39
            v42 = StandardError.new("again")
            raise(v42)
            while true
                break
                break unless v69
                v82 = (Float::NAN == 4)
                if v82
                    redo
                    while v42
                        v76 = StandardError.new(0)
                        if v76
                            redo
                        end
                        v54 = 1
                        v54 -= 1
                    end
                    break
                end
                v66 = 0
                v85 = v66
                v66 += 1
            end
        end
    rescue StandardError => v100
    end
    v4 = (v29 + v3 rescue __php_op(:+, v29, v3))
    return v4
end
v6 = nil
v63 = nil
puts(v63)
v14 = nil
v9 = hot_1(v14, nil)
v10 = nil
v90 = 0
while (v90 < 200)
    begin
        v66 = 0
        v85 = v66
        v66 += 1
        v94 = v85.call()
    rescue StandardError => v98
    end
    (v90 += 1)
end
puts(nil)
v18 = __regex("a/b+\\/", "i")
v20 = v18.test("a/bb/")
puts(v20)
puts(3)
v24 = nil
v29 = run_25()
v30 = nil
