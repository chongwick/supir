class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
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
def __caught(error)
    SeqThrown === error ? error.value : error
end
v1 = nil
v10 = nil
def run_25(*)
    v27 = 7
    return v27
end
v6 = nil
Object.define_method(:hot_1) do |v2 = nil, v3 = nil, *|
    v33 = nil
    v35 = (v33 <= v10 rescue __php_op(:<=, v33, v10))
    if v35
        while true
            begin
                v1 = method(:hot_1)
                v1 = (v1 + 1 rescue __num(v1) + 1)
            rescue StandardError, SystemStackError => v96
                v96 = __caught(v96)
            end
            v68 = (0 / 3)
            break unless v68
            if 0
                raise(v35)
            end
            if method(:run_25)
                redo
            end
            v65 = 0
            v84 = v65
            v65 = (v65 - 1 rescue __num(v65) - 1)
        end
        v36 = 1
    end
    v4 = (v2 + v33 rescue __js_op(:+, v2, v33))
    return v4
end
v3 = nil
v9 = hot_1(v3, (-9223372036854775808))
v10 = nil
v86 = 0
while (v86 < 200 rescue __js_op(:<, v86, 200))
    begin
        v90 = (v3.respond_to?(:call) ? v3.call() : nil)
    rescue StandardError, SystemStackError => v94
        v94 = __caught(v94)
    end
    (v86 = (v86 + 1 rescue __num(v86) + 1))
end
puts(v10)
v14 = nil
puts(nil)
v17 = nil
v68 = (0 / 3)
puts(v68)
puts(v14)
while true
    v55 = [1, 2, 3]
    v56 = v55.shift()
    v65 = 0
    v84 = v65
    v65 = (v65 - 1 rescue __num(v65) - 1)
    v59 = v84
    if v59
        v59 = (v56 < 3)
    end
    v30 = nil
    break unless v30
    puts(v56)
end
v29 = run_25()
v30 = nil
